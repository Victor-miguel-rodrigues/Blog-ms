<?php

namespace blog\simple\service\request;

class ApiRequest {


    public function Request(){
        $request = json_decode(file_get_contents('php://input'), true);

        if(!is_array($request)){
            return null;
        }

        foreach(['titulo', 'descricao', 'categoria', 'data', 'destaque','cidade','imagem'] as $camp){
           if (!isset($request[$camp]) || trim($request[$camp]) === '') {
                return null;
            }
        }

        return [
            "titulo" => $request['titulo'],
            "descricao" => $request['descricao'],
            "categoria" => $request['categoria'],
            "data" => $request['data'],
            "destaque" => $request['destaque'],
            "cidade" => $request['cidade'],
            "imagem" => $request['imagem']
        ];

    }



    /**
     * session_start();

// Geração do token
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

// Validação (exemplo para POST)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
        die('CSRF token inválido');
    }
    // Processar dados...
}   
     */






}