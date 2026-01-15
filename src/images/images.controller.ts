import { Controller, Get, Post, Body, Patch, Param, Delete, UploadedFile, UseInterceptors, BadRequestException } from '@nestjs/common';
import { ImagesService } from './images.service';
import { UpdateImageDto } from './dto/update-image.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('images')
export class ImagesController {
  constructor(private readonly imagesService: ImagesService) {}

  @Post('check/:itemId')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@Param('itemId') itemId: string, @UploadedFile() file: Express.Multer.File) {
    console.log(file);
    const maxSize = 250 * 1024 * 1024; 
    const allowedType = 'image/png';
    
    if (file.size > maxSize) {
      return {
        itemId,
        isValid: false,
        reason: 'File is too large'
      };
    }
    
    if (file.mimetype !== allowedType) {
      return {
        itemId,
        isValid: false,
        reason: 'The type is invalid.'
      };
    }
    
    return {
      itemId,
      isValid: true,
      reason: null
    };
  }


}
