create database iblog;


create table noticiais (

);

create table usuarios (
    id int auto_increment,
    nome varchar(255) not null,
    email varchar(255) not null,
    senha varchar(255) not null,

    primary key(id)
);

INSERT INTO usuarios (nome,email,senha) VALUES ('milask','maliske@gmail.com', 123456);