
let cart = [];

const app = {
    content: document.getElementById('app-content'),

    init() {
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.view) {
                if (e.state.view === 'product') {
                    this.viewProduct(e.state.id, false);
                } else {
                    this.navigate(e.state.view, false);
                }
            } else {
                this.navigate('home', false);
            }
        });

        const hash = window.location.hash.substring(1);
        if (hash.startsWith('product-')) {
            const id = parseInt(hash.split('-')[1]);
            this.viewProduct(id, true);
        } else if (hash) {
            this.navigate(hash, true);
        } else {
            this.navigate('home', true);
        }
        this.setupEventListeners();
    },

    setupEventListeners() {
        document.querySelector('.cart-btn').addEventListener('click', () => {
            document.getElementById('cart-overlay').classList.add('active');
        });
        document.querySelector('.close-cart').addEventListener('click', () => {
            document.getElementById('cart-overlay').classList.remove('active');
        });

        const checkoutBtn = document.querySelector('.checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => app.checkoutWhatsApp());
        }

        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active-mobile');
            });
        }
    },

    checkoutWhatsApp() {
        if (cart.length === 0) {
            alert("Votre panier est vide.");
            return;
        }

        let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        let text = "Bonjour HELIOR, je souhaite passer une commande :\n\n";
        cart.forEach(item => {
            text += `- ${item.quantity}x ${item.name} (${item.price} FCFA)\n`;
        });
        text += `\nTotal: *${total} FCFA*\n\nJe souhaite payer via Wave ou Orange Money.`;

        const phoneNumber = "2250554750188";
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    },

    updateCartCount() {
        document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.quantity, 0);
        this.renderCartItems();
    },

    addToCart(id) {
        const product = products.find(p => p.id === id);
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        this.updateCartCount();
        document.getElementById('cart-overlay').classList.add('active');
    },

    removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        this.updateCartCount();
    },

    renderCartItems() {
        const container = document.getElementById('cart-items-container');
        if (cart.length === 0) {
            container.innerHTML = '<p style="color:#aaa; text-align:center; margin-top:2rem;">Votre panier est vide.</p>';
            document.getElementById('cart-total-price').innerText = '0 FCFA';
            return;
        }

        container.innerHTML = cart.map(item => `
            <div style="display:flex; justify-content:space-between; margin-bottom:1rem; padding-bottom:1rem; border-bottom:1px solid #333">
                <div>
                    <h4>${item.name}</h4>
                    <p style="color:var(--accent)">${item.price} FCFA x ${item.quantity}</p>
                </div>
                <button onclick="app.removeFromCart(${item.id})" style="background:none; border:none; color:#ff4444; cursor:pointer">X</button>
            </div>
        `).join('');

        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        document.getElementById('cart-total-price').innerText = total + ' FCFA';
    },

    updateNav(view) {
        const navLinksContainer = document.querySelector('.nav-links');
        if (navLinksContainer && navLinksContainer.classList.contains('active-mobile')) {
            navLinksContainer.classList.remove('active-mobile');
        }

        document.querySelectorAll('.nav-links li').forEach(li => {
            li.classList.remove('active');
            if (li.innerText.toLowerCase().includes(view) ||
                (view === 'home' && li.innerText === 'Accueil') ||
                (view === 'products' && li.innerText === 'Boutique')) {
                li.classList.add('active');
            }
        });
    },

    navigate(view, pushState = true) {
        this.updateNav(view);
        const main = document.querySelector('main');
        
        // Fast Fade Out
        main.classList.add('page-transitioning');
        
        setTimeout(() => {
            window.scrollTo(0, 0);
            if (pushState) {
                window.history.pushState({ view: view }, "", "#" + view);
            }
            switch (view) {
                case 'home': this.renderHome(); break;
                case 'products': this.renderProducts(); break;
                case 'gallery': this.renderGallery(); break;
                case 'models': this.renderModels(); break;
                case 'shooting': this.renderShooting(); break;
                case 'social': this.renderSocial(); break;
                case 'history': this.renderHistory(); break;
                case 'brand': this.renderBrand(); break;
                case 'services': this.renderServices(); break;
                case 'partners': this.renderPartners(); break;
                default: this.renderHome();
            }
            
            // Fast Fade In
            setTimeout(() => {
                main.classList.remove('page-transitioning');
            }, 50);
        }, 150);
    },

    viewProduct(id, pushState = true) {
        const main = document.querySelector('main');
        main.classList.add('page-transitioning');
        
        setTimeout(() => {
            const product = products.find(p => p.id === id);
            if (!product) return;
            this.updateNav('');

            if (pushState) {
                window.history.pushState({ view: 'product', id: id }, "", "#product-" + id);
            }
            
            this.content.innerHTML = `
                <section class="section" style="padding-top:2rem;">
                    <button onclick="app.navigate('products')" style="background:none; border:none; color:#AAA; cursor:pointer; font-size:1rem; margin-bottom:2rem; transition:color 0.3s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#AAA'">
                        &#8592; Retour à la boutique
                    </button>
                    <div class="responsive-flex" style="gap:4rem;">
                        <div style="flex:1;">
                            <img src="${product.image}" onerror="this.src='placeholder-10.jpg'" style="width:100%; border-radius:10px;">
                        </div>
                        <div style="flex:1; display:flex; flex-direction:column; justify-content:center;">
                           <div class="product-detail-info">
                            <h1 style="font-family:var(--font-brand); font-size:2.5rem; margin-bottom:1rem;">${product.name}</h1>
                            <p style="color:var(--accent); font-size:1.8rem; font-weight:700; margin-bottom:2rem;">${product.price ? product.price.toLocaleString() : 'N/A'} FCFA</p>
                            
                            <div style="background:rgba(255,255,255,0.05); padding:1.5rem; border-radius:10px; border:1px solid #333; margin-bottom:2rem;">
                                <h3 style="color:var(--accent); font-size:0.9rem; text-transform:uppercase; margin-bottom:0.5rem; letter-spacing:1px;">L'HISTOIRE DU PRODUIT</h3>
                                <p style="color:#ccc; line-height:1.6; font-size:1.05rem;">${product.desc}</p>
                            </div>

                            <button class="btn-primary" style="width:100%; padding:1.5rem; font-size:1.2rem;" onclick="app.addToCart(${product.id})">
                                AJOUTER AU PANIER
                            </button>
                        </div>
                            
                            <div style="margin-top:3rem; background:var(--grey-light); padding:1.5rem; border-radius:10px;">
                                <h4 style="margin-bottom:0.8rem; display:flex; align-items:center; gap:0.5rem; font-family:var(--font-heading); color:var(--accent);">&#128274; Moyens de Paiement</h4>
                                <p style="color:#888; font-size:0.95rem; margin-bottom:1rem;">Paiement direct et sécurisé via Wave ou Orange Money sur notre WhatsApp.</p>
                                <div style="display:flex; gap:1rem; align-items:center;">
                                    <img src="wave-money.jfif" alt="Wave" onerror="this.style.display='none'" style="height:40px; border-radius:5px; background:white;">
                                    <img src="orange-money.jfif" alt="Orange Money" onerror="this.style.display='none'" style="height:40px; border-radius:5px; background:white;">
                                    <span style="font-weight:bold; color:var(--primary-text); margin-left:auto;">0554750188</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            `;
            window.scrollTo(0, 0);

            setTimeout(() => {
                main.classList.remove('page-transitioning');
            }, 50);
        }, 150);
    },

    renderHome() {
        this.content.innerHTML = `
            <section class="hero">
                <video autoplay muted loop playsinline class="hero-video">
                    <source src="video-illustration/hero-intro.mp4" type="video/mp4">
                    Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
                <div class="hero-content">
                    <h1 class="hero-title">HELIOR</h1>
                    <p class="hero-subtitle">Intelligence is Sexy</p>
                    <div class="hero-signature">heliorstudio</div>
                    <button class="btn-primary" style="margin-top:2.5rem;" onclick="app.navigate('products')">Découvrir la collection</button>
                </div>
            </section>
            
            <section class="section" style="background: var(--grey-dark)">
                <h2 class="section-title">Nouveautés</h2>
                <div class="product-grid">
                    ${products.slice(0, 3).map(p => this.productCardHTML(p)).join('')}
                </div>
            </section>

            <!-- Campaign Section -->
            <section style="background: #000; padding: 6rem 0; border-top: 1px solid #111;">
                <div class="container" style="max-width: 1200px; margin: 0 auto; padding: 0 2rem;">
                    <h2 class="section-title" style="text-align: left; margin-bottom: 3rem;">LA CAMPAGNE : <span class="text-gradient">AMSTERDAM</span></h2>
                    <div style="position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 30px 60px rgba(0,0,0,0.9); border: 1px solid rgba(255,255,255,0.05);">
                        <video controls autoplay muted loop playsinline style="width: 100%; display: block;">
                            <source src="video-illustration/campaign-amsterdam.mp4" type="video/mp4">
                            Votre navigateur ne supporte pas la lecture de vidéos.
                        </video>
                    </div>
                    <div class="hero-signature" style="font-size: 5rem; text-align: right; margin-top: 2rem; transform: rotate(-5deg); opacity: 0.7;">Paranoia</div>
                </div>
            </section>
        `;
    },

    renderProducts() {
        this.content.innerHTML = `
            <section class="section">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
                    <h1 class="section-title" style="margin:0;">Boutique Officielle</h1>
                    <select style="padding:0.5rem; background:black; color:white; border:1px solid var(--accent)">
                        <option>Trier par : Nouveautés</option>
                        <option>Prix : Croissant</option>
                        <option>Prix : Décroissant</option>
                    </select>
                </div>
                <div class="product-grid">
                    ${products.map(p => this.productCardHTML(p)).join('')}
                </div>
            </section>
        `;
    },

    renderGallery() {
        this.content.innerHTML = `
            <section class="section">
                <h1 class="section-title">Lookbook interactif</h1>
                <p style="text-align:center; margin-bottom:3rem; color:#aaa">Les prix sont directement affichés sur les visuels. Cliquez pour ajouter au panier.</p>
                <div class="gallery-grid">
                    ${products.map(p => `
                        <div class="gallery-item" onclick="app.viewProduct(${p.id})">
                            <img src="${p.image}" alt="${p.name}" onerror="this.src='placeholder-10.jpg'">
                            <div class="gallery-label">
                                <h3 style="font-family:var(--font-heading); margin-bottom:0.5rem">${p.name}</h3>
                                <p style="color:var(--accent); font-size:1.5rem; font-weight:bold">${p.price} FCFA</p>
                                <span style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1px">DÉCOUVRIR ➔</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    renderModels() {
        this.content.innerHTML = `
            <section class="section">
                <h1 class="section-title">Nos Ambassadeurs</h1>
                <div style="text-align:center; max-width:800px; margin:0 auto;">
                    <p style="font-size:1.2rem; color:#ccc;">Ils incarnent l'esprit d'HELIOR. Retrouvez ici les profils de nos modèles.</p>
                    <div class="responsive-grid-2" style="margin-top:3rem; gap:2rem;">
                        <a href="https://www.instagram.com/davidoo_66/?__pwa=1#" target="_blank" style="text-decoration:none; color:inherit;">
                            <div style="background:var(--grey-dark); padding:2rem; border-radius:10px; cursor:pointer; transition:all 0.3s;" onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 20px rgba(0,0,0,0.5)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                                <img src="davidoo.jpg" onerror="this.src='helior.jpg'" style="width:100px; height:100px; border-radius:50%; object-fit:cover; border:2px solid var(--accent); margin-bottom:1rem;">
                                <h3 style="font-family:var(--font-brand);">Davidoo</h3>
                                <p style="color:var(--accent);">@davidoo_66</p>
                            </div>
                        </a>
                         <div style="background:var(--grey-dark); padding:2rem; border-radius:10px;">
                            <div style="width:100px; height:100px; border-radius:50%; background:#222; margin:0 auto 1rem;"></div>
                            <h3 style="font-family:var(--font-brand);">Rejoignez-nous</h3>
                            <p style="color:var(--accent)">Devenez le prochain visage HELIOR.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    renderHistory() {
        this.content.innerHTML = `
            <section class="section" style="max-width:800px; margin:0 auto;">
                <h1 class="section-title text-gradient">L'Héritage H3LIOR</h1>
                <div style="color:#ccc; line-height:2; font-size:1.15rem;">
                    <p style="margin-bottom:2rem; font-style:italic; border-left:4px solid var(--accent); padding-left:1.5rem;">
                        "L'intelligence est la nouvelle séduction. L'unité est notre seule force. Le monde est à nous."
                    </p>
                    <p style="margin-bottom:1.5rem;">
                        HELIOR n'est pas seulement une marque de vêtements, c'est un mouvement. Née de l'ambition de redéfinir le streetwear urbain, HELIOR fusionne l'esthétique minimaliste avec des messages profonds de connexion humaine et d'élévation personnelle.
                    </p>
                    <p style="margin-bottom:1.5rem;">
                        Chaque collection est pensée comme une œuvre d'art : des visuels percutants, des typographies gothiques modernes et des symboles comme le "Circle Unity" qui représente deux figures reliées par un cœur.
                    </p>
                    <p style="margin-bottom:1.5rem;">
                        Notre slogan <strong>"INTELLIGENCE IS SEXY"</strong> rappelle que la véritable distinction vient de l'esprit, tandis que <strong>"THE WORLD IS YOURS"</strong> est notre cri de ralliement pour une génération sans limites.
                    </p>
                    <p>
                        Bienvenue dans le studio HΛLIOR. Restez imprévisibles. Le futur s'écrit maintenant.
                    </p>
                </div>
            </section>
        `;
    },

    renderBrand() {
        this.content.innerHTML = `
            <section class="section">
                <h1 class="section-title text-gradient">Identité & Direction Artistique</h1>
                <div style="display:flex; flex-direction:column; gap:4rem; margin-top:3rem;">
                    <div class="responsive-flex" style="gap:4rem; align-items:center;">
                        <div style="flex:1;">
                            <img src="helior.jpg" onerror="this.src='bg.jpg'" alt="Direction Artistique HELIOR" style="width:100%; border-radius:10px; box-shadow: 0 10px 40px rgba(0,0,0,0.6);">
                        </div>
                        <div style="flex:1;">
                            <h2 class="text-gradient" style="margin-bottom:1.5rem; font-size:2.5rem; font-family:var(--font-brand);">L'Essence de HELIOR</h2>
                            <p style="font-size:1.15rem; color:#ccc; line-height:1.9;">
                                HELIOR n'est pas seulement une marque de vêtements, c'est une déclaration d'indépendance et d'audace.<br>
                                Née de la volonté de fusionner l'élégance classique avec la désinvolture brute du streetwear, notre vision est sans compromis.<br>
                                Nous croyons fermement que "Intelligence is Sexy" : chaque pièce est conçue pour flatter l'intellect autant que la silhouette.<br>
                                La direction artistique puise son inspiration profonde dans l'esthétique "typo-maniac", le classique underground et le luxe minimaliste.<br>
                                Ici, l'exigence prime : nous privilégions des coupes affûtées et des matériaux durables pour traverser le temps.<br>
                                Des motifs exclusifs "Do Not Disturb" aux éditions enflammées, HELIOR se distingue par un charisme brut inimitable.<br>
                                Notre identité visuelle embrasse l'ombre et la lumière, se concentrant sur un minimalisme absolu et percutant.<br>
                                S'habiller en HELIOR, c'est refuser de se fondre dans la masse urbaine.<br>
                                C'est porter fièrement un état d'esprit créatif, affranchi, et résolument avant-gardiste.<br>
                                Bienvenue dans la nouvelle ère de l'esthétique urbaine, où le vêtement devient l'expression ultime de la pensée.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    renderServices() {
        this.content.innerHTML = `
            <section class="section" style="max-width:900px; margin:0 auto;">
                <h1 class="section-title">Services & Paiement</h1>
                <div class="responsive-grid-2" style="gap:2rem; margin-top:3rem;">
                    <div style="background:var(--grey-dark); padding:3rem; border-radius:10px;">
                        <h2 style="color:var(--accent); margin-bottom:1.5rem">Livraison & Retours</h2>
                        <ul style="color:#ccc; line-height:2; list-style:inside;">
                            <li>Livraison Express 24/48h</li>
                            <li>Expédition internationale</li>
                            <li>Qualité Garantie</li>
                            <li>Emballage premium éco-responsable</li>
                        </ul>
                    </div>
                    <div style="background:var(--grey-dark); padding:3rem; border-radius:10px;">
                        <h2 class="text-gradient" style="margin-bottom:1.5rem">Paiement Mobile Sécurisé</h2>
                        <ul style="color:#ccc; line-height:2; list-style:inside; margin-bottom:2rem;">
                            <li>Paiement instantané via Wave</li>
                            <li>Paiement via Orange Money</li>
                            <li>Validation de commande directement sur WhatsApp</li>
                            <li>100% Facile & Rapide</li>
                        </ul>
                        <div style="display:flex; gap:1rem; margin-bottom:2rem;">
                            <img src="wave-money.jfif" alt="Wave" onerror="this.style.display='none'" style="height:50px; border-radius:8px; background:white;">
                            <img src="orange-money.jfif" alt="Orange Money" onerror="this.style.display='none'" style="height:50px; border-radius:8px; background:white;">
                        </div>
                        <button class="btn-primary" style="width:100%; font-size:1rem; padding:1rem;" onclick="window.open('https://wa.me/2250554750188', '_blank')">Payer sur WhatsApp (0554750188)</button>
                    </div>
                </div>
            </section>
        `;
    },

    renderPartners() {
        this.content.innerHTML = `
            <section class="section" style="max-width:900px; margin:0 auto;">
                <h1 class="section-title text-gradient">Nos Partenaires</h1>
                <p style="text-align:center; color:#ccc; font-size:1.2rem; margin-bottom:3rem;">
                    Ils partagent notre vision, notre exigence et notre esthétique. Découvrez le cercle prestigieux des collaborateurs HELIOR.
                </p>
                <div class="product-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:2rem;">
                    <a href="https://www.instagram.com/blulab.inc/" target="_blank" style="text-decoration:none; color:inherit;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:10px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.boxShadow='0 10px 20px rgba(0,0,0,0.5)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.boxShadow='none'; this.style.transform='translateY(0)'">
                            <img src="partners/blulab.jpg" onerror="this.src='helior.jpg'" style="width:120px; height:120px; border-radius:50%; object-fit:cover; border:2px solid var(--accent); margin-bottom:1rem;">
                            <h2 style="font-family:var(--font-brand); margin-bottom:0.5rem;">Blulab</h2>
                            <p style="color:var(--accent); font-size:0.9rem; letter-spacing:1px; text-transform:uppercase; margin-bottom:1rem;">Boutique Partenaire</p>
                            <p style="color:#888; font-size:0.95rem;">Retrouvez les pièces exclusives HELIOR en rayon chez Blulab, notre partenaire retail de confiance.</p>
                            <p style="margin-top:1.5rem; font-size:0.8rem; color:var(--accent);">VOIR SUR INSTAGRAM ➔</p>
                        </div>
                    </a>
                    
                    <a href="https://www.instagram.com/sawce_vintage/" target="_blank" style="text-decoration:none; color:inherit;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:10px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.boxShadow='0 10px 20px rgba(0,0,0,0.5)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.boxShadow='none'; this.style.transform='translateY(0)'">
                            <img src="partners/sawce-vintage.jpg" onerror="this.src='helior.jpg'" style="width:120px; height:120px; border-radius:50%; object-fit:cover; border:2px solid var(--accent); margin-bottom:1.5rem;">
                            <h2 style="font-family:var(--font-brand); margin-bottom:0.5rem;">Sawce Vintage</h2>
                            <p style="color:var(--accent); font-size:0.9rem; letter-spacing:1px; text-transform:uppercase; margin-bottom:1rem;">Boutique Partenaire</p>
                            <p style="color:#888; font-size:0.95rem;">L'essence urbaine HELIOR rencontre le style intemporel chez Sawce Vintage, votre destination shopping.</p>
                            <p style="margin-top:1.5rem; font-size:0.8rem; color:var(--accent);">VOIR SUR INSTAGRAM ➔</p>
                        </div>
                    </a>

                    <a href="https://www.instagram.com/the.trust225/" target="_blank" style="text-decoration:none; color:inherit;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:10px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.boxShadow='0 10px 20px rgba(0,0,0,0.5)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.boxShadow='none'; this.style.transform='translateY(0)'">
                            <img src="partners/the-trust.jpg" onerror="this.src='helior.jpg'" style="width:120px; height:120px; border-radius:50%; object-fit:cover; border:2px solid var(--accent); margin-bottom:1.5rem;">
                            <h2 style="font-family:var(--font-brand); margin-bottom:0.5rem;">The Trust</h2>
                            <p style="color:var(--accent); font-size:0.9rem; letter-spacing:1px; text-transform:uppercase; margin-bottom:1rem;">Boutique Partenaire</p>
                            <p style="color:#888; font-size:0.95rem;">Commandez vos articles HELIOR et profitez de l'expérience unique offerte par The Trust.</p>
                            <p style="margin-top:1.5rem; font-size:0.8rem; color:var(--accent);">VOIR SUR INSTAGRAM ➔</p>
                        </div>
                    </a>
                </div>
                <div style="margin-top:4rem; padding:3rem; border:1px solid var(--accent); border-radius:10px; text-align:center; background:linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5));">
                    <h2 class="text-gradient" style="margin-bottom:1rem; font-family:var(--font-heading);">Devenir Partenaire</h2>
                    <p style="color:#aaa; max-width:600px; margin:0 auto 2rem;">Vous partagez l'ADN HELIOR et vous souhaitez collaborer sur des projets pointus et avant-gardistes ? Écrivez-nous dès maintenant sur WhatsApp ou Instagram.</p>
                    <button class="btn-primary" onclick="window.open('https://wa.me/2250554750188', '_blank')">Proposer une Collaboration</button>
                </div>
            </section>
        `;
    },

    renderShooting() {
        this.content.innerHTML = `
            <section class="section">
                <h1 class="section-title text-gradient">HELIOR Studio / Shooting</h1>
                <p style="text-align:center; color:#ccc; margin-bottom:4rem; max-width:700px; margin-left:auto; margin-right:auto;">Découvrez les coulisses de nos séances photos et l'univers visuel brut de nos campagnes officielles.</p>
                
                <div class="product-grid" style="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap:3rem;">
                    <!-- Vidéo Placeholder -->
                    <div style="background:#111; aspect-ratio:16/9; display:flex; align-items:center; justify-content:center; border:1px solid #333; border-radius:10px; position:relative; overflow:hidden;">
                         <img src="bg.jpg" style="width:100%; height:100%; object-fit:cover; opacity:0.3; filter:blur(5px);">
                         <div style="position:absolute; text-align:center;">
                            <div style="width:80px; height:80px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; margin:0 auto 1rem; cursor:pointer;">
                                <div style="width:0; height:0; border-top:15px solid transparent; border-bottom:15px solid transparent; border-left:25px solid black; margin-left:8px;"></div>
                            </div>
                            <h3 style="font-family:var(--font-heading);">Campagne 2025 (Vidéo)</h3>
                         </div>
                    </div>

                    <!-- Images Shooting -->
                    <div class="gallery-item">
                        <img src="helior.jpg" onerror="this.src='bg.jpg'" style="width:100%; height:100%; object-fit:cover;">
                        <div class="gallery-label">STUDIO S01</div>
                    </div>
                    <div class="gallery-item">
                        <img src="bg.jpg" style="width:100%; height:100%; object-fit:cover;">
                        <div class="gallery-label">OUTDOOR SESSION</div>
                    </div>
                </div>
            </section>
        `;
    },

    renderSocial() {
        this.content.innerHTML = `
            <section class="section" style="max-width:800px; margin:0 auto;">
                <h1 class="section-title text-gradient">Le Hub Social HELIOR</h1>
                <p style="text-align:center; color:#ccc; margin-bottom:4rem;">Rejoignez la communauté et suivez notre ascension sur tous les réseaux.</p>
                
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:2rem;">
                    <a href="https://www.tiktok.com/" target="_blank" style="text-decoration:none;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:15px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.borderColor='var(--accent)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.borderColor='#333'; this.style.transform='translateY(0)'">
                            <h2 style="font-family:var(--font-brand); color:white; font-size:2rem; margin-bottom:1rem;">TIKTOK</h2>
                            <p style="color:#888;">Videos, Backstage & Tendances</p>
                            <p style="margin-top:2rem; color:var(--accent);">S'ABONNER ➔</p>
                        </div>
                    </a>
                    <a href="https://www.instagram.com/" target="_blank" style="text-decoration:none;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:15px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.borderColor='var(--accent)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.borderColor='#333'; this.style.transform='translateY(0)'">
                            <h2 style="font-family:var(--font-brand); color:white; font-size:2rem; margin-bottom:1rem;">INSTAGRAM</h2>
                            <p style="color:#888;">Moodboard & Collections</p>
                            <p style="margin-top:2rem; color:var(--accent);">SUIVRE ➔</p>
                        </div>
                    </a>
                    <a href="https://wa.me/2250554750188" target="_blank" style="text-decoration:none;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:15px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.borderColor='var(--accent)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.borderColor='#333'; this.style.transform='translateY(0)'">
                            <h2 style="font-family:var(--font-brand); color:white; font-size:2rem; margin-bottom:1rem;">WHATSAPP</h2>
                            <p style="color:#888;">Commandes & Support Direct</p>
                            <p style="margin-top:2rem; color:var(--accent);">DISCUTER ➔</p>
                        </div>
                    </a>
                    <a href="https://www.facebook.com/" target="_blank" style="text-decoration:none;">
                        <div style="background:var(--grey-dark); padding:3rem; border-radius:15px; border:1px solid #333; text-align:center; transition:0.3s;" onmouseover="this.style.borderColor='var(--accent)'; this.style.transform='translateY(-5px)';" onmouseout="this.style.borderColor='#333'; this.style.transform='translateY(0)'">
                            <h2 style="font-family:var(--font-brand); color:white; font-size:2rem; margin-bottom:1rem;">FACEBOOK</h2>
                            <p style="color:#888;">Communauté & Actus</p>
                            <p style="margin-top:2rem; color:var(--accent);">REJOINDRE ➔</p>
                        </div>
                    </a>
                </div>
            </section>
        `;
    },

    productCardHTML(product) {
        return `
            <div class="product-card" onclick="app.viewProduct(${product.id})">
                <img class="product-image" src="${product.image}" alt="${product.name}" onerror="this.src='placeholder-10.jpg'">
                <div class="product-info" style="padding:1.5rem; display:flex; justify-content:space-between; align-items:flex-end;">
                    <div>
                        <div class="product-name" style="font-family:var(--font-heading); font-size:1.5rem; margin-bottom:0.5rem;">${product.name}</div>
                        <div style="color:#888; font-size:0.9rem; margin-top:5px;">${product.type}</div>
                    </div>
                    <div class="product-price" style="font-family:var(--font-heading); color:var(--accent); font-size:1.2rem;">${product.price} FCFA</div>
                </div>
                <div class="quick-add-container">
                    <button class="quick-add-btn" onclick="event.stopPropagation(); app.addToCart(${product.id})">
                        AJOUTER AU PANIER
                    </button>
                </div>
                <div class="discover-tag">
                    DÉCOUVRIR
                </div>
            </div>
        `;
    }
};

window.onload = () => {
    app.init();
};
