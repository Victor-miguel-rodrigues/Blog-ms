<?php

namespace blog\simple\middleware;

use Pecee\Http\Middleware\IMiddleware;
use Pecee\Http\Request;
use Pecee\SimpleRouter\SimpleRouter;

class RouteMiddleware implements IMiddleware{


    public function handle(Request $request): void
    {
        if (!isset($_SESSION['usuario']) || empty($_SESSION['usuario'])) {
            SimpleRouter::response()->redirect('/crud-simples/app');
        }
    }
}