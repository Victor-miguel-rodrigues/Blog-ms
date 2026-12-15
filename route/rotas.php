<?php

use blog\simple\controller\ApiController;
use blog\simple\controller\TestController;
use blog\simple\controller\UserController;
use blog\simple\middleware\GuestMiddleware;
use blog\simple\middleware\RouteMiddleware;
use Pecee\SimpleRouter\SimpleRouter;

SimpleRouter::setDefaultNamespace('blog\simple\controller');

SimpleRouter::get('crud-simples/', [TestController::class, 'index'])->addMiddleware(GuestMiddleware::class);



SimpleRouter::group(['prefix' => 'crud-simples/'], function () {
        SimpleRouter::get('api/posters', [ApiController::class, 'all']);
        SimpleRouter::post('api/cadastrarNoticiais', [ApiController::class, 'cadastrarNoticia']);
        SimpleRouter::post('api/noticias/delete/{id}', [ApiController::class, 'delete']);
        SimpleRouter::get('api/posters/cidades', [ApiController::class, 'getCidades']);
});

SimpleRouter::group(['prefix' => 'crud-simples'], function () {
        SimpleRouter::get('/app', [TestController::class, 'app'])->addMiddleware(GuestMiddleware::class);
        SimpleRouter::post('app/login', [UserController::class, 'login']);
        SimpleRouter::get('app/home', [TestController::class, 'home'])->addMiddleware(RouteMiddleware::class);
        SimpleRouter::post("app/logout", [UserController::class, 'logout']);
        SimpleRouter::get('app/cadastro/noticiais', [TestController::class, 'cadastro']);
});

SimpleRouter::start();