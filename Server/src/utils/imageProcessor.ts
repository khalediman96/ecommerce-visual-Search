import fs from 'fs/promises'
import * as mobilenet from '@tensorflow-models/mobilenet'
import * as tf from '@tensorflow/tfjs'
import '@tensorflow/tfjs-backend-cpu'
import sharp from 'sharp'

const IMAGE_SIZE = 224
const EMBEDDING_MODEL_NAME = 'mobilenet_v2'

let modelPromise: Promise<mobilenet.MobileNet> | null = null
let backendReady: Promise<void> | null = null

function isRemoteUrl(value: string): boolean {
  return /^https?:\/\//i.test(value)
}

function normalizeEmbedding(values: number[]): number[] {
  const magnitude = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0))
  if (!Number.isFinite(magnitude) || magnitude === 0) {
    return values
  }

  return values.map((value) => value / magnitude)
}

async function ensureBackend(): Promise<void> {
  if (!backendReady) {
    backendReady = tf.setBackend('cpu').then(() => tf.ready())
  }
  return backendReady
}

async function getModel(): Promise<mobilenet.MobileNet> {
  if (!modelPromise) {
    modelPromise = ensureBackend().then(() => mobilenet.load({ version: 2, alpha: 1 }))
  }

  return modelPromise
}

async function readImageBuffer(imageSource: string): Promise<Buffer> {
  if (!isRemoteUrl(imageSource)) {
    return fs.readFile(imageSource)
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => {
    controller.abort()
  }, 15_000)

  try {
    const response = await fetch(imageSource, { signal: controller.signal })
    if (!response.ok) {
      throw new Error(`Unable to fetch image source: ${response.status} ${response.statusText}`)
    }

    const payload = await response.arrayBuffer()
    return Buffer.from(payload)
  } finally {
    clearTimeout(timeout)
  }
}

export const imageProcessor = {
  modelName: EMBEDDING_MODEL_NAME,

  async generateEmbedding(imageSource: string): Promise<number[]> {
    const model = await getModel()
    const imageBuffer = await readImageBuffer(imageSource)

    // Use sharp to decode + resize — avoids the native tf.node.decodeImage binding
    const { data } = await sharp(imageBuffer)
      .resize(IMAGE_SIZE, IMAGE_SIZE, { fit: 'fill' })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })

    let imageTensor: tf.Tensor3D | null = null
    let batchedImage: tf.Tensor4D | null = null
    let embeddingTensor: tf.Tensor | null = null

    try {
      imageTensor = tf.tensor3d(new Uint8Array(data), [IMAGE_SIZE, IMAGE_SIZE, 3])
      batchedImage = imageTensor.toFloat().div(255).expandDims(0) as tf.Tensor4D

      embeddingTensor = model.infer(batchedImage, true) as tf.Tensor
      const values = Array.from(embeddingTensor.dataSync())

      return normalizeEmbedding(values)
    } finally {
      embeddingTensor?.dispose()
      batchedImage?.dispose()
      imageTensor?.dispose()
    }
  },
}

