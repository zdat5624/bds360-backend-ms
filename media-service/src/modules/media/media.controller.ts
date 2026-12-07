import {
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import 'multer';

import { AppException } from 'src/common/exception/app.exception';
import { ErrorCode } from 'src/common/exception/error-code.enum';
import { MediaService } from './media.service';

@ApiTags('Media')
@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('upload/file')
  @ApiOperation({ summary: 'Tải lên nhiều tệp tin' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
      },
      required: ['files'],
    },
  })
  @UseInterceptors(FilesInterceptor('files'))
  async uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
    this.validateEmptyFiles(files);

    const fileUrls = await Promise.all(
      files.map((file) => this.mediaService.storeFile(file)),
    );

    return fileUrls; // TransformInterceptor sẽ tự động bọc mảng này vào { data: [...] }
  }

  @Post('upload/image')
  @ApiOperation({ summary: 'Tải lên nhiều hình ảnh' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
        },
      },
      required: ['files'],
    },
  })
  @UseInterceptors(FilesInterceptor('files'))
  async uploadImages(@UploadedFiles() files: Express.Multer.File[]) {
    this.validateEmptyFiles(files);

    const fileUrls = await Promise.all(
      files.map((file) => this.mediaService.storeImage(file)),
    );

    return fileUrls; // TransformInterceptor sẽ lo phần bọc lại
  }

  private validateEmptyFiles(files: Express.Multer.File[]) {
    if (!files || files.length === 0 || !files[0]) {
      // 🌟 Đổi sang MISSING_FILE
      throw new AppException(ErrorCode.MISSING_FILE);
    }
  }
}