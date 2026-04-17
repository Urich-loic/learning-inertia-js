import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import toast, { ToastOptions } from 'react-hot-toast';
import React, { useEffect } from 'react'
import { PageProps } from '@/types';








export default function Index(  { posts, now, greetings }: { posts: unknown, now: any, greetings: string }) {


const { data, setData, post, processing, errors, reset, clearErrors } = useForm("StorePost",{
  body: '',
})

const { props } = usePage<PageProps>();

function submit(e) {
  e.preventDefault()
  post(route('posts.store'),{
    onSuccess:()=>{
        reset()  
    }
  })
}

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Posts index page
                </h2>
            }
        >
            <Head title="Posts">
                <meta name="description" content="Posts index page" />
                </Head>

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            
                        <div className="p-6 text-gray-900">
                            {props.can.create_post && <div className="mb-4">
                              
                                <form onSubmit={submit}>
                                    <textarea onFocus={()=>clearErrors('body')} name="body" className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 block shadow-sm w-full h-32" placeholder="What is on your mind?"
                                    onChange={e=>setData('body',e.target.value)}
                                    value={data.body}></textarea>
                                    {errors.body && <div className='text-red-500'>{errors.body}</div>}
                                    <button 
                                    disabled={processing}
                                    type="submit" 
                                    className={`mt-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                        Post
                                    </button>
                                </form>
                            </div>}
                        
                            {/* <button 
                            type='button' 
                            onClick={refreshPost} 
                            className='mt-2 text-indigo-500 px-4 py-2 rounded'>
                                Refresh post
                                </button> */}

                            <Link
                            href={route('posts.index')}
                            only={['posts']}
                            preserveState
                            type='button' 
                            preserveScroll
                            className='mt-2 text-indigo-500 px-4 py-2 rounded'
                                >Refresh post</Link>
                       
                            <div className="space-y-4 mt-4">
                                 {posts.data?.map((post:unknown) => {
                                    return (
                                        <div key={post.id} className="p-4 border rounded">
                                            <h3 className="text-lg font-bold">{post?.user.name}</h3>
                                            <p>{post.body}</p>
                                            <p className="text-sm text-gray-500">{post.created_at}</p>
                                        </div>
                                    );
                                 })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
