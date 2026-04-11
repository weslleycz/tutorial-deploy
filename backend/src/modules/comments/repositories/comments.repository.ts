import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Comment } from '../entities';

@Injectable()
export class CommentsRepository extends Repository<Comment> {
  constructor(private dataSource: DataSource) {
    super(Comment, dataSource.createEntityManager());
  }

  async findByPostId(postId: string): Promise<Comment[]> {
    return this.find({
      where: { postId },
      relations: ['author'],
      order: { createdAt: 'ASC' },
    });
  }
}
