import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { CommentsRepository } from './repositories';
import { CreateCommentDto, UpdateCommentDto, CommentResponseDto } from './dto';
import { Comment } from './entities';
import { User } from '../users/entities';

@Injectable()
export class CommentsService {
  constructor(private readonly commentsRepository: CommentsRepository) {}

  async create(
    createCommentDto: CreateCommentDto,
    user: User,
  ): Promise<CommentResponseDto> {
    const comment = this.commentsRepository.create({
      content: createCommentDto.content,
      postId: createCommentDto.postId,
      author: user,
    });

    const savedComment = await this.commentsRepository.save(comment);
    return this.mapCommentToResponse(savedComment);
  }

  async findByPost(postId: string): Promise<CommentResponseDto[]> {
    const comments = await this.commentsRepository.findByPostId(postId);
    return comments.map((comment) => this.mapCommentToResponse(comment));
  }

  async update(
    id: string,
    updateCommentDto: UpdateCommentDto,
    userId: string,
  ): Promise<CommentResponseDto> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!comment) {
      throw new NotFoundException('Comentário não encontrado.');
    }

    if (comment.author.id !== userId) {
      throw new ForbiddenException(
        'Você não tem permissão para editar este comentário.',
      );
    }

    await this.commentsRepository.update(id, updateCommentDto);
    
    const updatedComment = await this.commentsRepository.findOne({
      where: { id },
      relations: ['author'],
    });
    
    return this.mapCommentToResponse(updatedComment!);
  }

  async remove(id: string, userId: string): Promise<void> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!comment) {
      throw new NotFoundException('Comentário não encontrado.');
    }

    if (comment.author.id !== userId) {
      throw new ForbiddenException(
        'Você não tem permissão para excluir este comentário.',
      );
    }

    await this.commentsRepository.remove(comment);
  }

  private mapCommentToResponse(comment: Comment): CommentResponseDto {
    return {
      id: comment.id,
      content: comment.content,
      postId: comment.postId,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt,
      author: {
        id: comment.author.id,
        name: comment.author.name,
        email: comment.author.email,
        createdAt: comment.author.createdAt,
        updatedAt: comment.author.updatedAt,
      },
    };
  }
}
