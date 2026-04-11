import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLikesToPosts1750000000000 implements MigrationInterface {
    name = 'AddLikesToPosts1750000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "posts_liked_by_users" (
                "postsId" varchar NOT NULL, 
                "usersId" varchar NOT NULL, 
                PRIMARY KEY ("postsId", "usersId")
            )
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_5914fa0c5d5d852cbcc83fb3a4" ON "posts_liked_by_users" ("postsId") 
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_8a7cb019ad7ec9bac841dcc393" ON "posts_liked_by_users" ("usersId") 
        `);
        await queryRunner.query(`
            CREATE TABLE "temporary_posts_liked_by_users" (
                "postsId" varchar NOT NULL, 
                "usersId" varchar NOT NULL, 
                CONSTRAINT "FK_5914fa0c5d5d852cbcc83fb3a41" FOREIGN KEY ("postsId") REFERENCES "posts" ("id") ON DELETE CASCADE ON UPDATE CASCADE, 
                CONSTRAINT "FK_8a7cb019ad7ec9bac841dcc393f" FOREIGN KEY ("usersId") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE, 
                PRIMARY KEY ("postsId", "usersId")
            )
        `);
        await queryRunner.query(`
            INSERT INTO "temporary_posts_liked_by_users"("postsId", "usersId") 
            SELECT "postsId", "usersId" FROM "posts_liked_by_users"
        `);
        await queryRunner.query(`DROP TABLE "posts_liked_by_users"`);
        await queryRunner.query(`ALTER TABLE "temporary_posts_liked_by_users" RENAME TO "posts_liked_by_users"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "posts_liked_by_users"`);
    }
}
