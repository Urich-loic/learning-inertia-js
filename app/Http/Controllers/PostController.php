<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpKernel\HttpCache\Store;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('user')->latest()->get();
        $now = now()->format('Y-m-d H:i:s');
    
        return Inertia('Posts/Index',[
            'posts' => PostResource::collection($posts),
            'now' => $now,
        ]);
    }


    public function store( StorePostRequest $request )
    {
        // auth()->user()->posts()->create($request->validated());
        return redirect()->route('posts.index')->with('message',[
            'type' => 'success',
            'body' => 'Post created successfully'
        ]);
    }
}
