import { Home, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-white">
              <Home className="w-6 h-6" />
              <span className="font-bold text-xl">E-Commerce</span>
            </Link>
            <p className="text-sm text-gray-400">
              Sua loja online com os melhores produtos e precos. Entrega rapida e segura para todo o Brasil.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Links Rapidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Categorias
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Ofertas
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="font-semibold text-white mb-4">Atendimento</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Politica de Devolucao
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Politica de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>Rua Exemplo, 123 - Cidade, Estado</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>contato@ecommerce.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} E-Commerce. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              {/* Social media placeholders */}
              <span className="text-sm text-gray-500">Siga-nos nas redes sociais</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
