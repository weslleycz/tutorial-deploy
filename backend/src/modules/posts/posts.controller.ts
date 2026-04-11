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
import { PostsService } from './posts.service';
import { CreatePostDto, UpdatePostDto, PostResponseDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { RequestWithUser } from '../../common';

@ApiTags('posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar uma nova postagem' })
  @ApiResponse({ status: HttpStatus.CREATED, type: PostResponseDto })
  async create(
    @Body() createPostDto: CreatePostDto,
    @Request() req: RequestWithUser,
  ) {
    return this.postsService.create(createPostDto, req.user);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as postagens' })
  @ApiResponse({ status: HttpStatus.OK, type: [PostResponseDto] })
  async findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma postagem pelo ID' })
  @ApiResponse({ status: HttpStatus.OK, type: PostResponseDto })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Não encontrado' })
  async findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar uma postagem' })
  @ApiResponse({ status: HttpStatus.OK, type: PostResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
    @Request() req: RequestWithUser,
  ) {
    return this.postsService.update(id, updatePostDto, req.user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir uma postagem' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Excluído' })
  async remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.postsService.remove(id, req.user.id);
  }

  @Post(':id/like')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Curtir/Descurtir uma postagem' })
  @ApiResponse({ status: HttpStatus.OK, type: PostResponseDto })
  async toggleLike(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.postsService.toggleLike(id, req.user);
  }
}
