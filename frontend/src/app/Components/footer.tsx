import {
  Coffee,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-amber-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-8 w-8 text-amber-300" />
              <h3 className="text-2xl font-bold">Coffee House</h3>
            </div>
            <p className="text-amber-100 mb-6 max-w-md">
              Oferecemos a melhor experiência em café, com grãos selecionados e
              preparados com amor para você.
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 text-amber-300 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-amber-300 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-amber-300 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-300">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Produtos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Sobre Nós
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-300">
              Contato
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-300" />
                <span className="text-amber-100">(11) 9999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-300" />
                <span className="text-amber-100">contato@coffeehouse.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-300" />
                <span className="text-amber-100">São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-amber-800 mt-8 pt-6 text-center">
          <p className="text-amber-200 text-sm">
            © 2024 Coffee House. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
