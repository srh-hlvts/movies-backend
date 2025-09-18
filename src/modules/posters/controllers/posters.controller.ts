import {
  Controller,
  UploadedFile,
  Post,
  UseInterceptors,
  Delete,
  Param,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PostersService } from '@src/modules/posters/services';

/**
 * REST controller for poster file operations.
 */
@Controller('posters')
export class PostersController {
  constructor(private readonly postersService: PostersService) {}

  /**
   * Uploads a poster image and returns its generated filename.
   * Expects `multipart/form-data` with a `file` field.
   */
  @Post()
  @UseInterceptors(FileInterceptor('file'))
  public create(@UploadedFile() file: Express.Multer.File): string {
    return this.postersService.save(file);
  }

  /**
   * Deletes a poster.
   */
  @Delete(':id')
  public delete(@Param('id') id: string): void {
    return this.postersService.delete(id);
  }
}
