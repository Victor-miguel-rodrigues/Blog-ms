<?php

namespace blog\simple\model;

use blog\simple\config\configDB;
use PDO;

class UserModel {
    

    public configDB $config;

    public function __construct()
    {
       $this->config = new configDB();
    }

    public function criarCadastro(){

    }


    public function login($email){
        $inst = $this->config->RequisicaoDB();

        $stmt = $inst->prepare("select email,senha from usuarios where email = ?");

        $stmt->execute([
            $email
        ]);

        if($stmt->rowCount() > 0){
            $dados = $stmt->fetchAll(PDO::FETCH_OBJ);
            return $dados;
        }else{
            return 'error';
        }
    }
}