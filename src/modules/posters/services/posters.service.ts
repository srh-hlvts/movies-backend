import { Injectable } from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs';
import { randomUUID } from 'crypto';

@Injectable()
export class PostersService {
  /**
   * Resolves an absolute path inside the storage root.
   */
  public storage(...parts: string[]): string {
    return path.join(path.resolve(process.env.STORAGE), ...(parts ?? []));
  }

  /**
   * Saves a poster buffer to disk using a UUID filename with `.jpg` extension.
   *
   * Returns:
   * - The generated filename on success.
   * - `null` on error (caller should handle null).
   */
  public save(poster: Express.Multer.File): string | null {
    try {
      const fileName = `${randomUUID()}.jpg`;
      const filePath = this.storage(fileName);

      fs.writeFileSync(filePath, poster.buffer);

      return fileName;
    } catch {
      return null;
    }
  }

  /**
   * Deletes a poster file from disk if it exists.
   */
  public delete(poster: string): void {
    const filePath = this.storage(poster);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}
