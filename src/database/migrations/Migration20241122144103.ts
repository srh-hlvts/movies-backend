import { Migration } from '@mikro-orm/migrations';

export class Migration20241122144103 extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `create table \`movies\` (\`id\` varchar(36) not null, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`title\` varchar(255) not null, \`user_id\` varchar(255) not null, \`publishing_year\` int not null, \`poster\` varchar(255) null, primary key (\`id\`)) default character set utf8mb4 engine = InnoDB;`,
    );

    this.addSql(
      `create table \`users\` (\`id\` varchar(36) not null, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`email\` varchar(255) not null, \`password\` varchar(255) not null, primary key (\`id\`)) default character set utf8mb4 engine = InnoDB;`,
    );
  }
}
