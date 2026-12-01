<?php

namespace App\Services\Auth;

use App\Models\users;
use Illuminate\Support\Facades\Auth;

class LoginService
{
    public function Login($credentials)
    {
        if (!Auth::attempt($credentials)) {
            return response()->json(['
            message' => 'Email or Password is incorrect'
            ], 401);
        }

        $user = Auth::users();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'user' => $user,
            'access_token' => $token,
            'token_type' => 'Bearer',
        ]);
    }
}
