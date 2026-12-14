export default function Footer() {
	return (
		<footer className="bg-brand-navy text-white py-16">
			<div className="max-w-6xl mx-auto px-8">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-12">
					<div>
						<h3 className="text-3xl font-light tracking-wider font-display mb-6">
							<span className="text-brand-blue">DENT</span>
							<span className="text-brand-green">ESSA</span>
						</h3>
						<p className="text-gray-300 mb-6 font-light leading-relaxed">
							Precision-driven care to restore your smile with
							confidence, comfort, and long-lasting results.
						</p>
						<div className="flex space-x-4">
							<a
								href="https://www.instagram.com/drdakshmutreja?cnvx=YjFpZWw3NGZ4dWhm&utm_source=qr"
								className="text-gray-400 hover:text-pink-400 transition-colors"
								aria-label="Instagram"
							>
								<svg
									className="w-6 h-6"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
								</svg>
							</a>
							<a
								href="https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJnXkaVvc-rjsR4MUXRuTi1aw"
								target="_blank"
								rel="noopener noreferrer"
								className="text-gray-400 hover:text-brand-blue transition-colors"
								aria-label="Google Business Profile"
							>
								<svg
									className="w-6 h-6"
									viewBox="0 0 24 24"
									aria-hidden="true"
								>
									<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
									<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
									<path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
									<path fill="#EA4335" d="M12 5.37c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.82 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37z" />
								</svg>
							</a>
							<a
								href="https://www.linkedin.com/in/dr-daksh-mutreja-597571a8/"
								className="text-gray-400 hover:text-brand-blue transition-colors"
								aria-label="LinkedIn"
							>
								<svg
									className="w-6 h-6"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
								</svg>
							</a>
						</div>
					</div>

					<div>
						<h4 className="text-xl font-light mb-6 tracking-wider">
							QUICK LINKS
						</h4>
						<ul className="space-y-3">
							<li>
								<a
									href="#about"
									className="text-gray-300 hover:text-white transition-colors font-light"
								>
									About Us
								</a>
							</li>
							<li>
								<a
									href="#services"
									className="text-gray-300 hover:text-white transition-colors font-light"
								>
									Implant Specialities
								</a>
							</li>
							<li>
								<a
									href="#technology"
									className="text-gray-300 hover:text-white transition-colors font-light"
								>
									AI Driven Precision
								</a>
							</li>
							<li>
								<a
									href="#appointments"
									className="text-gray-300 hover:text-white transition-colors font-light"
								>
									Book Appointment
								</a>
							</li>
							<li>
								<a
									href="#contact"
									className="text-gray-300 hover:text-white transition-colors font-light"
								>
									Contact Us
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className="text-xl font-light mb-6 tracking-wider">
							SPECIALITIES
						</h4>
						<ul className="space-y-3 text-gray-300 font-light">
							<li>Single Implants</li>
							<li>All-on-X Solutions</li>
							<li>Zygomatic Implants</li>
							<li>Full-Mouth Restoration</li>
							<li>Bone Grafting</li>
							<li>Immediate Loading</li>
						</ul>
					</div>

					<div>
						<h4 className="text-xl font-light mb-6 tracking-wider">
							CONTACT INFO
						</h4>
						<div className="text-gray-300 space-y-4 font-light leading-relaxed">
							<div>
								<p className="text-white font-medium mb-1">
									ADDRESS
								</p>
								<p className="text-sm">
									1/4, Basement, BHEL Layout Main Road,
									Rajarajeshwari Nagar, Bangalore - 98
								</p>
							</div>
							<div>
								<p className="text-white font-medium mb-1">
									CONTACT
								</p>
								<p className="text-sm">+91 86606 03183</p>
								<p className="text-sm">+91 86187 44043</p>
								<p className="text-sm">
									worldimplantcenter@gmail.com
								</p>
							</div>
							<div>
								<a
									href="tel:+918660603183"
									className="inline-block bg-brand-blue hover:bg-brand-blue/90 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors"
								>
									CALL NOW
								</a>
							</div>
						</div>
					</div>
				</div>

				<div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
					<p className="font-light tracking-wide">
						&copy; 2026 DENTESSA DENTAL CLINIC. ALL RIGHTS RESERVED.
					</p>
					<p className="text-sm mt-2">
						Care, Inventiveness & Precision.
					</p>
				</div>
			</div>
		</footer>
	);
}
