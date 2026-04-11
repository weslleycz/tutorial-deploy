import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  ManyToMany,
  JoinTable,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities';
import { Comment } from '../../comments/entities';

@Entity('posts')
export class Post {
  @ApiProperty({ description: 'ID único do post' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Título do post' })
  @Column({ type: 'varchar', length: 255 })
  title: string;

  @ApiProperty({ description: 'Conteúdo do post' })
  @Column({ type: 'text' })
  content: string;

  @ApiProperty({ type: () => User, description: 'Autor do post' })
  @ManyToOne(() => User, (user) => user.posts)
  author: User;

  @ApiProperty({ type: () => [Comment], description: 'Comentários da postagem' })
  @OneToMany(() => Comment, (comment) => comment.post)
  comments: Comment[];

  @ApiProperty({ description: 'Data de criação' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Data de atualização' })
  @UpdateDateColumn()
  updatedAt: Date;

  @ApiProperty({ type: () => [User], description: 'Usuários que curtiram a postagem' })
  @ManyToMany(() => User)
  @JoinTable()
  likedBy: User[];
}
