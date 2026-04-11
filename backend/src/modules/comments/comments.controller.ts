import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto, UpdateCommentDto, CommentResponseDto } from './dto';
import { JwtAuthGuard } from '../auth';
import type { RequestWithUser } from '../../common';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar um novo comentário' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CommentResponseDto })
  async create(
    @Body() createCommentDto: CreateCommentDto,
    @Request() req: RequestWithUser,
  ) {
    return this.commentsService.create(createCommentDto, req.user);
  }

  @Get('post/:postId')
  @ApiOperation({ summary: 'Listar comentários de uma postagem' })
  @ApiResponse({ status: HttpStatus.OK, type: [CommentResponseDto] })
  async findByPost(@Param('postId') postId: string) {
    return this.commentsService.findByPost(postId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar um comentário' })
  @ApiResponse({ status: HttpStatus.OK, type: CommentResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
    @Request() req: RequestWithUser,
  ) {
    return this.commentsService.update(id, updateCommentDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir um comentário' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Excluído' })
  async remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.commentsService.remove(id, req.user.id);
  }
}
