import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0b0b0b] border-t border-zinc-800">

      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* Sponsors */}

        <h3 className="mb-6 text-xl font-semibold text-white">
          Sponsors
        </h3>

        <div className="mb-16 grid grid-cols-2 gap-6 text-center text-gray-400 md:grid-cols-5">
          <div>NIT DELHI</div>
          <div>INDIAN BIT</div>
          <div>NIT SILCHAR</div>
          <div>IIT BOMBAY</div>
          <div>ROBO COMPANY</div>
        </div>

        <div className="border-t border-zinc-800 pt-10">

          <div className="grid gap-10 md:grid-cols-3">

            {/* Quick Links */}

            <div>

              <h3 className="mb-4 font-semibold text-white">
                QUICK LINKS
              </h3>

              <ul className="space-y-2 text-gray-400">

                <li>The Arena</li>

                <li>Episodes</li>

                <li>National Rankings</li>

                <li>Programs</li>

                <li>Rulebook</li>

              </ul>

            </div>

            {/* Resources */}

            <div>

              <h3 className="mb-4 font-semibold text-white">
                RESOURCES
              </h3>

              <ul className="space-y-2 text-gray-400">

                <li>Join Team</li>

                <li>Sponsorships</li>

                <li>Help Center</li>

                <li>Contact</li>

                <li>Legal</li>

              </ul>

            </div>

            {/* Social */}

            <div>

              <h3 className="mb-4 font-semibold text-white">
                SOCIAL MEDIA
              </h3>

              <div className="flex gap-5 text-2xl text-white">

                <FaYoutube className="cursor-pointer hover:text-red-500" />

                <FaInstagram className="cursor-pointer hover:text-red-500" />

                <FaFacebookF className="cursor-pointer hover:text-red-500" />

                <FaTwitter className="cursor-pointer hover:text-red-500" />

              </div>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;