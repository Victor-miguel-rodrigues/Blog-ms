create database iblog;
use iblog;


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

create table noticiais_cadastradas(
    id int auto_increment,
    id_user int,
    id_noticia int,
    data_postagem date,
    data_ultima_modificacao,

    primary key(id),
    foreign key (id_user) references usuarios(id),
    foreign key (id_noticia) references noticiais(id)
);


