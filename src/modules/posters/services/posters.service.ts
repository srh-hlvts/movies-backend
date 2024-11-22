import { Injectable } from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs';
import { randomUUID } from 'crypto';

@Injectable()
export class PostersService {
  public getPostersDir(cwd: string): string {
    const storageDir = process.env.STORAGE;
    const uploadDir = path.join(cwd, storageDir);

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    return uploadDir;
  }

  public storage(...parts: string[]): string {
    return path.join(path.resolve(process.env.STORAGE), ...(parts ?? []));
  }

  public save(poster: Express.Multer.File): string | null {
    try {
      const fileName = `${randomUUID()}.jpg`;
      const filePath = this.storage(fileName);

      fs.writeFileSync(filePath, poster.buffer);

      return fileName;
    } catch (_e) {
      return null;
    }
  }

  public delete(poster: string): void {
    const filePath = this.storage(poster);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}
