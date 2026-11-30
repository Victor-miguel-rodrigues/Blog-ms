<?php

namespace blog\simple\service\request;

class UserRequest {


    public function request(){
        $request = json_decode(file_get_contents('php://input'), true);

        foreach(['email','senha'] as $camp){
            if(empty(trim($camp))){
                return null;
            }
        }
        
        return [
            'email' => $request['email'],
            'senha' => $this->passeword($request['senha'])
        ];
    }


    public function passeword($password){
        if(preg_match('/[a-zA-Z0-9\s+_]+/', $password)){
            return $password;
        }

        return "incorrete password";
    }
}