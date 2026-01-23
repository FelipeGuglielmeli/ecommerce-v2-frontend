'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAuthContext } from '@/providers/auth-provider';
import { LoginForm } from './login-form';
import { RegisterForm } from './register-form';
import { SocialLoginButtons } from './social-login-buttons';
import { User, MapPin, Package, LogOut, ChevronRight } from 'lucide-react';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}

function UserProfile() {
  const { user, logout, closeAuthModal } = useAuthContext();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    closeAuthModal();
  };

  const menuItems = [
    {
      icon: Package,
      label: 'Meus Pedidos',
      description: 'Acompanhe seus pedidos',
      href: '/pedidos',
    },
    {
      icon: MapPin,
      label: 'Meus Endereços',
      description: 'Gerencie seus endereços de entrega',
      href: '/enderecos',
    },
  ];

  return (
    <div className="px-4 pb-4 md:px-0 md:pb-0">
      <div className="flex flex-col items-center space-y-3 pb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <User className="h-10 w-10 text-primary" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold">{user.name}</h3>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <Separator className="mb-4" />

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeAuthModal}
            className="flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-accent"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <item.icon className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
        ))}
      </nav>

      <Separator className="my-4" />

      <Button
        variant="outline"
        className="w-full text-destructive hover:bg-destructive hover:text-destructive-foreground"
        onClick={handleLogout}
      >
        <LogOut className="mr-2 h-4 w-4" />
        Sair da conta
      </Button>
    </div>
  );
}

function AuthForms() {
  const { closeAuthModal } = useAuthContext();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  return (
    <div className="px-4 pb-4 md:px-0 md:pb-0">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'register')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Entrar</TabsTrigger>
          <TabsTrigger value="register">Criar conta</TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="mt-6 space-y-4">
          <SocialLoginButtons />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                ou continue com e-mail
              </span>
            </div>
          </div>

          <LoginForm onSuccess={closeAuthModal} />
        </TabsContent>

        <TabsContent value="register" className="mt-6 space-y-4">
          <SocialLoginButtons />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                ou cadastre-se com e-mail
              </span>
            </div>
          </div>

          <RegisterForm
            onSuccess={() => setActiveTab('login')}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, isAuthenticated, user } = useAuthContext();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const title = isAuthenticated ? `Olá, ${user?.name?.split(' ')[0]}!` : 'Bem-vindo!';

  if (isDesktop) {
    return (
      <Dialog open={isAuthModalOpen} onOpenChange={closeAuthModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">
              {title}
            </DialogTitle>
          </DialogHeader>
          {isAuthenticated ? <UserProfile /> : <AuthForms />}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={isAuthModalOpen} onOpenChange={closeAuthModal}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle className="text-center text-2xl font-bold">
            {title}
          </DrawerTitle>
        </DrawerHeader>
        <div className="max-h-[80vh] overflow-y-auto">
          {isAuthenticated ? <UserProfile /> : <AuthForms />}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
