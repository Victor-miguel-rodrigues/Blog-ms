<?php

namespace blog\simple\controller;

use blog\simple\model\ApiModel;
use blog\simple\service\request\ApiRequest;
use Exception;

class ApiController {

    private ApiRequest $request;
    private ApiModel $model;

    public function __construct()
    {
       $this->request = new ApiRequest();
       $this->model = new ApiModel();
    }

    public function all(){
        $dadosDb = $this->model->getAll();
        return json_encode($dadosDb);
    }

    public function getCidades(){
        $dadosDb = $this->model->getCidades();
        return json_encode($dadosDb);
    }

    public function cadastrarNoticia(){
        
        $request = $this->request->Request();

        if ($request === null) {
            http_response_code(400);
            return json_encode(['erro' => 'Dados incorretos ou vazios']);
        }
       
        $this->model->salvarNoticias($request);

        if(http_response_code() === 201){
            return json_encode([
                "status" => "criado com sucesso"
            ]);
        }else{
             return json_encode([
                "status" => "falha",
                "code" => http_response_code()
            ]);
        }
    }


    public function delete($id){

        $vinda = $this->model->delete($id);
        return json_encode([$vinda]);
    }
}