<?php

namespace App\Services\Auth;

use App\Models\users;
use Illuminate\Support\Facades\Hash;

class RegisterService
{
    public function Register($data)
    {
        $user = users::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'phone' => $data['phone'],
            'role' => $data['role'],
        ]);

        if (!$user) {
            return response()->json([
                'message' => 'User registration failed'
            ], 500);
        }

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
        ], 201);
    }
}