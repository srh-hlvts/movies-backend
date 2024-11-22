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

@Controller('posters')
export class PostersController {
  constructor(private readonly postersService: PostersService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  public create(@UploadedFile() file: Express.Multer.File): string {
    return this.postersService.save(file);
  }

  @Delete(':id')
  public delete(@Param('id') id: string): void {
    return this.postersService.delete(id);
  }
}
