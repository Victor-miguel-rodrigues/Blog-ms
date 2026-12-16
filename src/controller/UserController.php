<?php

namespace blog\simple\controller;

use blog\simple\model\UserModel;
use blog\simple\service\request\UserRequest;

class UserController {

    public UserRequest $request;
    public UserModel $model;

    public function __construct()
    {
        $this->request = new UserRequest();
        $this->model = new UserModel();
    }

    public function login(){
        $req = $this->request->request();
        
        if($req == null){
            return json_encode([
                "error" => "Dados nulo"            
            ]);
        }

        $dados = $this->model->login($req['email']);

        if(!empty($dados) and $req['email'] === $dados[0]->email and $req['senha'] === $dados[0]->senha){
            $_SESSION['usuario'] = true;
            return json_encode(['sucesso' => true]);
        }else{
          return json_encode(['sucesso' => false]);
        }


    }


    public function logout(){
        session_destroy();
        session_unset();
        $_SESSION['usuario'] = false;

        return json_encode(['sucesso' => true]);
    }

}

