import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PostsRepository } from './repositories';
import { CreatePostDto, UpdatePostDto, PostResponseDto } from './dto';
import { Post } from './entities';
import { User } from '../users/entities';

@Injectable()
export class PostsService {
  constructor(private readonly postsRepository: PostsRepository) {}

  async create(
    createPostDto: CreatePostDto,
    user: User,
  ): Promise<PostResponseDto> {
    const post = this.postsRepository.create({
      ...createPostDto,
      author: user,
    });

    const savedPost = await this.postsRepository.save(post);
    return this.mapPostToResponse(savedPost);
  }

  async findAll(): Promise<PostResponseDto[]> {
    const posts = await this.postsRepository.find({
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
    return posts.map((post) => this.mapPostToResponse(post));
  }

  async findOne(id: string): Promise<PostResponseDto> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!post) {
      throw new NotFoundException('Postagem não encontrada.');
    }

    return this.mapPostToResponse(post);
  }

  async update(
    id: string,
    updatePostDto: UpdatePostDto,
    userId: string,
  ): Promise<PostResponseDto> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!post) {
      throw new NotFoundException('Postagem não encontrada.');
    }

    if (post.author.id !== userId) {
      throw new ForbiddenException(
        'Você não tem permissão para editar esta postagem.',
      );
    }

    await this.postsRepository.update(id, updatePostDto);
    
    const updatedPost = await this.postsRepository.findOne({
      where: { id },
      relations: ['author'],
    });
    
    return this.mapPostToResponse(updatedPost!);
  }

  async remove(id: string, userId: string): Promise<void> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!post) {
      throw new NotFoundException('Postagem não encontrada.');
    }

    if (post.author.id !== userId) {
      throw new ForbiddenException(
        'Você não tem permissão para excluir esta postagem.',
      );
    }

    await this.postsRepository.remove(post);
  }

  private mapPostToResponse(post: Post): PostResponseDto {
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      author: {
        id: post.author.id,
        name: post.author.name,
        email: post.author.email,
        createdAt: post.author.createdAt,
        updatedAt: post.author.updatedAt,
      },
    };
  }
}
