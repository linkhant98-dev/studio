import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Logo } from "@/components/logo"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  const loginImage = PlaceHolderImages.find(img => img.id === 'login-background');

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="hidden bg-gray-100 lg:block relative">
        {loginImage && (
           <Image
            src={loginImage.imageUrl}
            alt={loginImage.description}
            data-ai-hint={loginImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-primary/20"></div>
        <div className="relative z-10 flex flex-col justify-between h-full p-10 text-white">
            <div className="flex items-center text-lg font-medium text-primary-foreground">
                <Logo className="h-8 w-8 mr-2 text-primary-foreground" />
                MLMS
            </div>
            <div className="mt-auto">
                <blockquote className="space-y-2">
                <p className="text-lg backdrop-blur-sm bg-black/20 p-4 rounded-lg">
                    “This system has streamlined our entire membership and licensing process, saving us countless hours of administrative work.”
                </p>
                <footer className="text-sm">Sofia Davis, System Admin</footer>
                </blockquote>
            </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-12 px-4 sm:px-0 bg-background">
        <div className="mx-auto grid w-full max-w-sm gap-6">
          <div className="grid gap-2 text-center">
             <h1 className="text-3xl font-bold font-headline text-primary">
              Welcome Back
            </h1>
            <p className="text-balance text-muted-foreground">
              Sign in to manage memberships and licenses.
            </p>
          </div>
          <LoginForm />
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="#" className="underline text-primary">
              Contact Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
