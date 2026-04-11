import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Post } from '../../posts/entities';
import { Comment } from '../../comments/entities';

@Entity('users')
export class User {
  @ApiProperty({ description: 'ID único do usuário' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Nome do usuário' })
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiProperty({ description: 'Email do usuário' })
  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @ApiProperty({ description: 'Senha do usuário' })
  @Column({ type: 'varchar', length: 255 })
  password: string;

  @ApiProperty({ type: () => [Post], description: 'Posts do usuário' })
  @OneToMany(() => Post, (post) => post.author)
  posts: Post[];

  @ApiProperty({ type: () => [Comment], description: 'Comentários do usuário' })
  @OneToMany(() => Comment, (comment) => comment.author)
  comments: Comment[];

  @ApiProperty({ description: 'Data de criação' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Data de atualização' })
  @UpdateDateColumn()
  updatedAt: Date;

}
