import { productEmbeddingService } from '../services/productEmbeddingService'

export async function processImageQueue(): Promise<void> {
  await productEmbeddingService.syncAllProductEmbeddings()
}

