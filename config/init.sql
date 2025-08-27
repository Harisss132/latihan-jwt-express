create database if not exists movies_db_rawMySQL_JWT;
use movies_db_rawMySQL_JWT;

create table if not exists users (
id int auto_increment primary key,
email varchar(255) not null,
name varchar(255) not null,
password varchar(255) not null,
createdAt datetime default current_timestamp,
updatedAt datetime default current_timestamp on update current_timestamp);

create table if not exists categories (
id int auto_increment primary key,
name varchar(255) not null,
description int not null,
createdAt datetime default current_timestamp,
updatedAt datetime default current_timestamp on update current_timestamp,
userId INT,
constraint fk_categories_user foreign key (userId) references users(id) on delete set null);

create table if not exists movies (
id int auto_increment primary key,
title varchar(255) not null,
year int not null,
createdAt datetime default current_timestamp,
updatedAt datetime default current_timestamp on update current_timestamp,
categoryId int,
userId int,
constraint fk_movies_category foreign key (categoryId) references categories(id) on delete set null,
constraint fk_movies_user foreign key (userId) references users(id) on delete set null);

drop table categories;