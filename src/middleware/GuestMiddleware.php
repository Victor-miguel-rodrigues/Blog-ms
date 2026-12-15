<?php

namespace blog\simple\middleware;

use Pecee\Http\Middleware\IMiddleware;
use Pecee\Http\Request;
use Pecee\SimpleRouter\SimpleRouter;

class GuestMiddleware implements IMiddleware{


    public function handle(Request $request): void
    {
       if (isset($_SESSION['usuario']) && !empty($_SESSION['usuario']) && $_SESSION['usuario'] == true) {
            SimpleRouter::response()->redirect('/crud-simples/app/home');
        }
    }
}