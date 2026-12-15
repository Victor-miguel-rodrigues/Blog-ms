<?php

namespace blog\simple\model;

use blog\simple\config\configDB;
use PDO;

class ApiModel {


    public configDB $config;


    public function __construct()
    {
        $this->config = new configDB();
    }


    public function salvarNoticias(array $noticias){
      $insertion =  $this->config->RequisicaoDB();
      $stmt = $insertion->prepare('insert into noticiais (titulo,descricao,categoria,cidade,data,destaque,imagem) values (?,?,?,?,?,?,?)');
      $stmt->execute([
         $noticias['titulo'], $noticias['descricao'],$noticias['categoria'], $noticias['cidade'],$noticias['data'],
         $noticias['destaque'],$noticias['imagem']
      ]);


      if($stmt->rowCount() > 0){
        return http_response_code(201);
      }else{
        return http_response_code(400);
      }
    }

    public function getAll(){
        $instante = $this->config->RequisicaoDB();

        $stmt = $instante->query("select * from noticiais");

        if(!$stmt){
            http_response_code(400);
        }

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

   public function getCidades(){
      $instante = $this->config->RequisicaoDB();

      $stmt = $instante->query("select distinct  cidade from noticiais");

      if($stmt->rowCount() <= 0){
         
      }
      return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function delete($id){
      $instante = $this->config->RequisicaoDB();
      $stmt = $instante->prepare('Delete from noticiais where id = ?');
      $stmt->execute([$id]);

      if($stmt->rowCount() > 0){
         return true;
      }

      return false;
    }
}