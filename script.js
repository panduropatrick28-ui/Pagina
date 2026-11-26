/* =========================================================
   TIENDA MORAIMA LÓPEZ — Precios Reales, Catálogo y Funciones
   ========================================================= */

const WHATSAPP_NUMERO = '51944953206';
const INICIAL_MOSTRAR = 12;

/**
 * Catálogo completo con precios referenciales al público en Perú (S/).
 */
const PRODUCTOS = [
    {
        id: 1,
        nombre: 'Orecare 5 Herbal Whitening',
        categoria: 'cuidado',
        categoriaLabel: 'Cuidado Personal',
        presentacion: 'Pasta dental herbal Sakura Mint',
        precio: 39.00,
        destacado: false,
        tag: 'Más vendido',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.33 AM (1).jpeg',
        descripcion: 'Cuidado bucal integral con 5 extractos herbales: limpia profundamente, fortalece encías y devuelve el brillo natural a tus dientes.',
        beneficios: [
            'Ayuda a blanquear de forma suave sin dañar el esmalte.',
            'Protege encías sensibles y combate la placa bacteriana.',
            'Sabor fresco Sakura Mint de larga duración.'
        ],
        modoUso: 'Cepillar los dientes después de cada comida durante 2 a 3 minutos.'
    },
    {
        id: 2,
        nombre: 'CordyCafé Tiens',
        categoria: 'bebidas',
        categoriaLabel: 'Bebidas y Digestión',
        presentacion: 'Caja x 12 sobres (15 g c/u)',
        precio: 63.60,
        destacado: false,
        tag: 'Popular',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.33 AM (2).jpeg',
        descripcion: 'Delicioso café premezclado enriquecido con extracto de Cordyceps para brindarte energía sostenida, enfoque mental y bienestar respiratorio.',
        beneficios: [
            'Aporta vitalidad diaria sin la pesadez del café tradicional.',
            'Apoya el sistema inmunológico y respiratorio.',
            'Ideal para mañanas activas o jornadas de trabajo y estudio.'
        ],
        modoUso: 'Disolver 1 sobre en una taza de agua caliente (150 ml), mezclar y disfrutar.'
    },
    {
        id: 3,
        nombre: 'Cordyceps 500 mg',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Frasco x 100 cápsulas',
        precio: 187.20,
        destacado: false,
        tag: 'Top Defensas',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.34 AM (1).jpeg',
        descripcion: 'Suplemento natural a base de micelio de Cordyceps sinensis que fortalece las defensas, apoya pulmones y riñones y combate la fatiga.',
        beneficios: [
            'Refuerza la respuesta inmunológica natural.',
            'Mejora la resistencia física y reduce el cansancio.',
            'Apoya la función respiratoria y renal.'
        ],
        modoUso: 'Tomar 2 cápsulas, 2 veces al día con agua tibia después de las comidas.'
    },
    {
        id: 4,
        nombre: 'Espirulina 250 mg',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Frasco x 100 cápsulas',
        precio: 118.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.34 AM.jpeg',
        descripcion: 'Superalimento rico en proteínas vegetales, vitaminas y minerales que nutre, eleva la energía y apoya la desintoxicación natural.',
        beneficios: [
            'Alto aporte de nutrientes, hierro y antioxidantes.',
            'Ayuda a combatir el agotamiento y reforzar defensas.',
            'Excelente complemento en dietas equilibradas.'
        ],
        modoUso: 'Tomar 2 a 4 cápsulas al día con abundante agua antes o después de comer.'
    },
    {
        id: 5,
        nombre: 'Chitosa 150 mg',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Frasco x 100 cápsulas',
        precio: 190.20,
        destacado: false,
        tag: '',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.35 AM (1).jpeg',
        descripcion: 'Fibra natural de quitosano que contribuye al control de peso, absorción de grasas en la dieta y equilibrio digestivo.',
        beneficios: [
            'Apoya el control del colesterol y metabolismo de grasas.',
            'Favorece la salud intestinal y la depuración.',
            'Complemento ideal para programas de bienestar corporal.'
        ],
        modoUso: 'Tomar 2 cápsulas con un vaso grande de agua antes de las comidas principales.'
    },
    {
        id: 6,
        nombre: 'Viokal (Calcio Nutritivo)',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Caja x 10 sobres (10 g c/u)',
        precio: 88.20,
        destacado: false,
        tag: 'Esencial',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.35 AM.jpeg',
        descripcion: 'Calcio nutritivo en polvo de alta absorción con vitaminas y minerales para fortalecer huesos, dientes y articulaciones.',
        beneficios: [
            'Alta biodisponibilidad para el cuidado del sistema óseo.',
            'Enriquecido con vitaminas A, D, C y minerales.',
            'Fácil de disolver en agua tibia, leche o jugos.'
        ],
        modoUso: 'Disolver 1 sobre al día en agua tibia (aprox. 60 °C) y beber de inmediato.'
    },
    {
        id: 7,
        nombre: 'Té TianShi',
        categoria: 'bebidas',
        categoriaLabel: 'Bebidas y Digestión',
        presentacion: 'Caja x 40 bolsas filtrantes',
        precio: 80.00,
        destacado: false,
        tag: 'Detox',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.36 AM (1).jpeg',
        descripcion: 'Infusión milenaria de hierbas seleccionadas (Gynostemma, té verde, flor de loto) que ayuda a depurar y equilibrar tu digestión.',
        beneficios: [
            'Favorece la limpieza suave del organismo y la digestión.',
            'Ayuda a controlar la retención de líquidos y lípidos.',
            'Rinde hasta 40 tazas o litros de infusión diaria.'
        ],
        modoUso: 'Dejar reposar 1 bolsita filtrante en agua caliente durante 10 minutos y beber.'
    },
    {
        id: 8,
        nombre: 'Zinc Protein',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Frasco en cápsulas',
        precio: 58.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.12.36 AM.jpeg',
        descripcion: 'Suplemento clave para el crecimiento saludable, regeneración celular, piel sana y fortalecimiento del sistema inmunológico.',
        beneficios: [
            'Indispensable para defensas fuertes en jóvenes y adultos.',
            'Contribuye al cuidado de la piel, cabello y uñas.',
            'Apoya la concentración y el apetito equilibrado.'
        ],
        modoUso: 'Tomar según indicación del envase con agua después de los alimentos.'
    },
    {
        id: 9,
        nombre: 'Colágeno Forte + Ginseng',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Caja en sobres líquidos (Solución oral)',
        precio: 117.00,
        destacado: false,
        tag: 'Más vendido',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.14.45 AM.jpeg',
        descripcion: 'Péptidos de colágeno hidrolizado potenciados con ginseng y miel para una piel más firme, articulaciones protegidas y energía renovada.',
        beneficios: [
            'Promueve la elasticidad, hidratación y firmeza de la piel.',
            'Protege cartílagos, tendones y articulaciones.',
            'Formato líquido listo para tomar en cualquier lugar.'
        ],
        modoUso: 'Tomar 1 sobre diario directamente o diluido en agua, preferiblemente por la mañana.'
    },
    {
        id: 10,
        nombre: 'SpaKare Breathing Element',
        categoria: 'cuidado',
        categoriaLabel: 'Cuidado Personal',
        presentacion: 'Frasco gotero 10 ml (100% puro)',
        precio: 70.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/WhatsApp Image 2026-09-23 at 10.16.22 AM.jpeg',
        descripcion: 'Mezcla de aceites esenciales botánicos 100% puros que despejan las vías respiratorias, refrescan el ambiente y ayudan a relajar la mente.',
        beneficios: [
            'Sensación inmediata de alivio y frescura respiratoria.',
            'Ideal para aromaterapia, difusores o inhalación suave.',
            'Ayuda a reducir el estrés y mejorar el descanso.'
        ],
        modoUso: 'Colocar 2 a 3 gotas en un difusor, pañuelo o recipiente con agua caliente para inhalar.'
    },
    {
        id: 11,
        nombre: 'Cilvaris Rejuvenating Gel',
        categoria: 'cuidado',
        categoriaLabel: 'Cuidado Personal',
        presentacion: 'Tubo 80 ml',
        precio: 69.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/Cilvaris.jpg',
        descripcion: 'Gel facial conductor e hidratante formulado especialmente para potenciar los tratamientos con el dispositivo Cilvaris y cuidar la firmeza del rostro.',
        beneficios: [
            'Hidrata profundamente y facilita el deslizamiento del equipo Cilvaris.',
            'Mejora la conductividad de radiofrecuencia y microcorrientes.',
            'Deja la piel suave, luminosa y sin sensación grasosa.'
        ],
        modoUso: 'Aplicar una capa uniforme sobre el rostro limpio antes de usar Cilvaris o como gel hidratante.'
    },
    {
        id: 12,
        nombre: 'Luteína Visión Plus',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Caja x 30 gomitas (3 g c/u)',
        precio: 44.00,
        destacado: false,
        tag: 'Cuidado Visual',
        imagen: 'imagen/Luteina.webp',
        descripcion: 'Gomitas antioxidantes con luteína, zeaxantina, astaxantina, vitamina C y betacaroteno que protegen tus ojos frente a pantallas y luz azul.',
        beneficios: [
            'Cada gomita aporta 5 mg de luteína y 1 mg de zeaxantina.',
            'Reduce la fatiga visual por uso de celular y computadora.',
            'Delicioso sabor frutal fácil de consumir para toda la familia.'
        ],
        modoUso: 'Masticar 1 a 2 gomitas al día acompañadas de tus comidas.'
    },
    {
        id: 13,
        nombre: 'Orecare Herbal sin Flúor',
        categoria: 'cuidado',
        categoriaLabel: 'Cuidado Personal',
        presentacion: 'Tubo 135 g',
        precio: 36.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/Orecare sin flour.jpeg',
        descripcion: 'Pasta dental con extractos de hierbas chinas tradicionales, libre de flúor, que cuida dientes y encías brindando aliento fresco para toda la familia.',
        beneficios: [
            'Fórmula libre de flúor con extractos herbales naturales.',
            'Previene la sensibilidad y protege las encías.',
            'Rinde bastante gracias a su presentación de 135 g.'
        ],
        modoUso: 'Usar una pequeña porción en el cepillo después de cada comida.'
    },
    {
        id: 14,
        nombre: 'Fibra Tiens',
        categoria: 'bebidas',
        categoriaLabel: 'Bebidas y Digestión',
        presentacion: 'Frasco x 70 tabletas masticables',
        precio: 115.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/WhatsApp Image 2026-09-28 at 12.00.57 PM.jpeg',
        descripcion: 'Tabletas masticables con fibra de avena, manzana y jujube que regulan el tránsito intestinal, brindan saciedad y mejoran la digestión.',
        beneficios: [
            'Combate el estreñimiento de forma suave y natural.',
            'Genera sensación de saciedad entre comidas.',
            'Práctico formato masticable de agradable sabor.'
        ],
        modoUso: 'Masticar 2 a 3 tabletas al día acompañadas de un vaso grande de agua.'
    },
    {
        id: 15,
        nombre: 'Digesfit',
        categoria: 'bebidas',
        categoriaLabel: 'Bebidas y Digestión',
        presentacion: 'Caja x 15 sachets (50 ml c/u)',
        precio: 114.40,
        destacado: false,
        tag: 'Digestivo',
        imagen: 'imagen/WhatsApp Image 2026-09-28 at 12.00.58 PM (1).jpeg',
        descripcion: 'Bebida funcional con mezcla concentrada de frutas y verduras fermentadas que equilibra la flora intestinal y recarga tu energía.',
        beneficios: [
            'Favorece la digestión ligera después de comidas pesadas.',
            'Rica en enzimas y prebióticos de origen vegetal.',
            'Sachets individuales listos para llevar y tomar.'
        ],
        modoUso: 'Tomar 1 sachet al día, puro o diluido en medio vaso de agua fresca.'
    },
    {
        id: 16,
        nombre: 'Prostaforte Tiens',
        categoria: 'suplementos',
        categoriaLabel: 'Suplementos',
        presentacion: 'Frasco x 60 cápsulas blandas',
        precio: 96.00,
        destacado: false,
        tag: 'Nuevo',
        imagen: 'imagen/WhatsApp Image 2026-09-28 at 12.00.58 PM.jpeg',
        descripcion: 'Suplemento masculino formulado con licopeno natural de tomate y antioxidantes para proteger la salud prostática y el bienestar urinario.',
        beneficios: [
            'Apoya la función saludable de la próstata en hombres adultos.',
            'Fórmula antioxidante concentrada en cápsulas blandas.',
            'Contribuye al bienestar urinario y vitalidad diaria.'
        ],
        modoUso: 'Tomar 2 cápsulas blandas al día con agua junto a las comidas.'
    },
    {
        id: 17,
        nombre: 'Airiz Pack Completo',
        categoria: 'cuidado',
        categoriaLabel: 'Cuidado Personal',
        presentacion: 'Set x 6 paquetes (Día, Noche y Protectores)',
        precio: 82.00,
        destacado: false,
        tag: 'Pack Ahorro',
        imagen: 'imagen/tiens_airiz.jpg',
        descripcion: 'Kit completo de higiene femenina con tecnología de Oxígeno Activo e Iones Negativos: máxima absorción, suavidad de algodón y protección antibacteriana.',
        beneficios: [
            'Incluye 3 paquetes de día, 1 de noche y 2 de protectores diarios.',
            'Ayuda a prevenir malos olores e irritaciones.',
            'Ultra delgadas, transpirables y libres de químicos agresivos.'
        ],
        modoUso: 'Uso diario, nocturno y durante todo el ciclo según necesidad.'
    },
    {
        id: 18,
        nombre: 'Airiz Uso Diario (10 und)',
        categoria: 'cuidado',
        categoriaLabel: 'Cuidado Personal',
        presentacion: 'Paquete x 10 toallas día',
        precio: 14.00,
        destacado: false,
        tag: '',
        imagen: 'imagen/toallas-airiz.png',
        descripcion: 'Toallas sanitarias de algodón suave con banda de oxígeno activo e iones negativos para una protección cómoda, seca y segura durante el día.',
        beneficios: [
            '8 capas de protección con absorción rápida.',
            'Sensación fresca y transpirable sin rozaduras.',
            'Empaque individual sellado para mayor higiene.'
        ],
        modoUso: 'Cambiar cada 3 a 4 horas para mantener una higiene íntima óptima.'
    },
    {
        id: 19,
        nombre: 'Cilvaris (Dispositivo RF)',
        categoria: 'equipos',
        categoriaLabel: 'Equipos de Bienestar',
        presentacion: 'Equipo facial portátil + base',
        precio: 965.00,
        destacado: true,
        tag: 'Equipo Top',
        imagen: 'imagen/Cilvaris.png',
        descripcion: 'Dispositivo estético de alta tecnología con radiofrecuencia, EMS y fototerapia LED para rejuvenecimiento facial y efecto lifting en casa.',
        beneficios: [
            'Estimula la producción natural de colágeno y elastina.',
            'Ayuda a tensar el óvalo facial y suavizar líneas de expresión.',
            'Ligero, recargable y con niveles de intensidad ajustables.'
        ],
        modoUso: 'Usar 10 minutos sobre el rostro limpio aplicando Cilvaris Rejuvenating Gel.'
    },
    {
        id: 20,
        nombre: 'Masajeador Capilar TQ-Z06',
        categoria: 'equipos',
        categoriaLabel: 'Equipos de Bienestar',
        presentacion: 'Aparato multifuncional de cuidado craneal',
        precio: 751.00,
        destacado: true,
        tag: 'Tecnología',
        imagen: 'imagen/Masajeador capilar.png',
        descripcion: 'Masajeador inteligente de cuidado craneal que combina acupresión, vibración y láser de baja frecuencia para activar la circulación capilar.',
        beneficios: [
            'Alivia dolores de cabeza, estrés y fatiga mental.',
            'Estimula los folículos pilosos y fortalece el cuero cabelludo.',
            'Diseño ergonómico con pantalla LCD y modos programables.'
        ],
        modoUso: 'Deslizar suavemente por la cabeza o zonas musculares durante 5 a 15 minutos.'
    },
    {
        id: 21,
        nombre: 'Masajeador de Circulación',
        categoria: 'equipos',
        categoriaLabel: 'Equipos de Bienestar',
        presentacion: 'Equipo terapéutico vibratorio de pies',
        precio: 3140.80,
        destacado: true,
        tag: 'Profesional',
        imagen: 'imagen/Masajedor de circulacion sanginia.webp',
        descripcion: 'Equipo terapéutico de alta frecuencia que estimula los puntos reflejos de los pies y reactiva el flujo sanguíneo en todo el cuerpo.',
        beneficios: [
            'Alivia pesadez, hormigueo y cansancio en piernas y pies.',
            'Ayuda a mejorar la oxigenación y vitalidad corporal.',
            'Ideal para personas con largas jornadas de pie o sentadas.'
        ],
        modoUso: 'Utilizar 15 minutos al día de pie o sentado apoyando las plantas descalzas.'
    }
];

const TESTIMONIOS_INICIALES = [
    {
        nombre: 'María G. — Lima',
        producto: 'Colágeno Forte + Ginseng',
        estrellas: 5,
        comentario: '"Los productos Tiens son excelentes. Compré el Colágeno y he notado gran cambio en mi piel y energía. La atención de Moraima fue muy amable y llegó rápido."'
    },
    {
        nombre: 'Carlos R. — Lima',
        producto: 'CordyCafé Tiens',
        estrellas: 5,
        comentario: '"El CordyCafé me encanta, me da energía sostenida sin temblores. La calidad se nota desde la primera taza y el trato personalizado hace toda la diferencia."'
    },
    {
        nombre: 'Lucía V. — Callao',
        producto: 'Orecare y Té TianShi',
        estrellas: 5,
        comentario: '"Pedí la pasta Orecare y el Té TianShi para mi familia. Todo llegó sellado el mismo día y me explicaron claramente cómo tomarlo."'
    }
];

const INFO_MODALES = {
    preguntas: {
        titulo: 'Preguntas Frecuentes',
        html: `
            <p><strong>¿Los productos Tiens son originales?</strong><br>
            Sí, trabajamos únicamente con productos originales y sellados de Tiens Perú.</p>
            <p><strong>¿Puedo recibir asesoría antes de comprar?</strong><br>
            ¡Claro! Puedes escribirnos por WhatsApp al +51 944 953 206 o usar el formulario de contacto y Moraima te orientará sin compromiso.</p>
            <p><strong>¿Los precios están actualizados en Soles?</strong><br>
            Sí, todos los precios mostrados en el catálogo corresponden a valores referenciales al público en Soles peruanos (S/).</p>
        `
    },
    envios: {
        titulo: 'Envíos y Delivery',
        html: `
            <ul>
                <li><strong>Lima Metropolitana y Callao:</strong> Entregas coordinadas el mismo día o dentro de las 24 horas hábiles.</li>
                <li><strong>Provincias del Perú:</strong> Despachos seguros mediante Shalom, Olva Courier o agencia de tu preferencia.</li>
                <li>Te enviamos foto del comprobante y código de seguimiento apenas sale tu pedido.</li>
            </ul>
        `
    },
    pagos: {
        titulo: 'Métodos de Pago',
        html: `
            <ul>
                <li><strong>Billeteras digitales:</strong> Yape y Plin de forma rápida y sin comisiones.</li>
                <li><strong>Transferencia bancaria:</strong> BCP, Interbank y BBVA.</li>
                <li><strong>Contraentrega:</strong> Disponible en distritos seleccionados de Lima previa coordinación por WhatsApp.</li>
            </ul>
        `
    },
    garantia: {
        titulo: 'Garantía y Devoluciones',
        html: `
            <p>Todos nuestros suplementos y equipos pasan por control de calidad antes de enviarse.</p>
            <ul>
                <li>Los equipos de bienestar cuentan con garantía por defectos de fábrica.</li>
                <li>Si recibes un producto dañado en el traslado o con error en el pedido, gestionamos el cambio inmediato dentro de las primeras 48 horas.</li>
            </ul>
        `
    }
};

/* ---------- ESTADO GLOBAL ---------- */
let carrito = cargarCarritoSeguro();
let testimonios = cargarTestimoniosSeguro();
let categoriaActual = 'todos';
let textoBusqueda = '';
let ordenActual = 'destacados';
let mostrarTodos = false;

/* ---------- ELEMENTOS DEL DOM ---------- */
const els = {
    featuredGrid: document.getElementById('featured-grid'),
    productsGrid: document.getElementById('lista-productos'),
    emptyState: document.getElementById('empty-state'),
    loadMoreWrap: document.getElementById('load-more-wrap'),
    btnVerMas: document.getElementById('btn-ver-mas'),
    contadorProductos: document.getElementById('contador-productos'),
    buscador: document.getElementById('buscador-productos'),
    limpiarBusqueda: document.getElementById('limpiar-busqueda'),
    ordenar: document.getElementById('ordenar-productos'),
    filtrosCategoria: document.getElementById('filtros-categoria'),
    btnResetFiltros: document.getElementById('btn-reset-filtros'),

    testimonialsGrid: document.getElementById('testimonials-grid'),
    btnAbrirTestimonio: document.getElementById('btn-abrir-testimonio'),
    reviewModalBackdrop: document.getElementById('review-modal-backdrop'),
    cerrarReviewModal: document.getElementById('cerrar-review-modal'),
    reviewForm: document.getElementById('review-form'),

    contactForm: document.getElementById('contact-form'),

    cartCount: document.getElementById('cart-count'),
    drawerCountLabel: document.getElementById('drawer-count-label'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartDrawerFooter: document.getElementById('cart-drawer-footer'),
    cartTotal: document.getElementById('cart-total'),
    clienteNombre: document.getElementById('cliente-nombre'),
    clientePago: document.getElementById('cliente-pago'),

    cartDrawer: document.getElementById('cart-drawer'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    btnAbrirCarrito: document.getElementById('abrir-carrito'),
    btnCerrarCarrito: document.getElementById('cerrar-carrito'),
    btnVaciarCarrito: document.getElementById('vaciar-carrito'),
    btnPedirWhatsapp: document.getElementById('btn-pedir-whatsapp'),

    mobileDrawer: document.getElementById('mobile-drawer'),
    mobileBackdrop: document.getElementById('mobile-menu-backdrop'),
    btnMenuMobile: document.getElementById('btn-menu-mobile'),
    btnCerrarMenuMobile: document.getElementById('cerrar-menu-mobile'),

    productModalBackdrop: document.getElementById('product-modal-backdrop'),
    productModalBody: document.getElementById('modal-product-body'),
    cerrarProductModal: document.getElementById('cerrar-product-modal'),

    infoModalBackdrop: document.getElementById('info-modal-backdrop'),
    infoModalBody: document.getElementById('info-modal-body'),
    cerrarInfoModal: document.getElementById('cerrar-info-modal'),

    btnScrollTop: document.getElementById('btn-scroll-top'),
    toastContainer: document.getElementById('toast-container')
};

/* ---------- INICIALIZACIÓN ---------- */
document.addEventListener('DOMContentLoaded', () => {
    renderizarDestacados();
    renderizarCatalogo();
    renderizarTestimonios();
    renderizarCarrito();
    inicializarEventos();
});

function inicializarEventos() {
    // Búsqueda en tiempo real
    els.buscador.addEventListener('input', (e) => {
        textoBusqueda = e.target.value.trim().toLowerCase();
        els.limpiarBusqueda.hidden = textoBusqueda.length === 0;
        renderizarCatalogo();
    });

    els.limpiarBusqueda.addEventListener('click', () => {
        textoBusqueda = '';
        els.buscador.value = '';
        els.limpiarBusqueda.hidden = true;
        renderizarCatalogo();
        els.buscador.focus();
    });

    // Ordenamiento
    els.ordenar.addEventListener('change', (e) => {
        ordenActual = e.target.value;
        renderizarCatalogo();
    });

    // Categorías
    els.filtrosCategoria.addEventListener('click', (e) => {
        const pill = e.target.closest('.cat-pill');
        if (!pill) return;
        seleccionarCategoria(pill.dataset.category);
    });

    // Restablecer filtros
    els.btnResetFiltros.addEventListener('click', () => {
        textoBusqueda = '';
        ordenActual = 'destacados';
        els.buscador.value = '';
        els.limpiarBusqueda.hidden = true;
        els.ordenar.value = 'destacados';
        seleccionarCategoria('todos');
    });

    // Cargar más / Ver menos
    els.btnVerMas.addEventListener('click', () => {
        mostrarTodos = !mostrarTodos;
        renderizarCatalogo();
    });

    // Delegación de botones de productos, footer y modales
    document.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-add-id]');
        if (addBtn) {
            agregarAlCarrito(Number(addBtn.dataset.addId), 1);
            return;
        }

        const detailBtn = e.target.closest('[data-detail-id]');
        if (detailBtn) {
            abrirModalProducto(Number(detailBtn.dataset.detailId));
            return;
        }

        const infoBtn = e.target.closest('.footer-modal-btn');
        if (infoBtn) {
            abrirModalInfo(infoBtn.dataset.info);
            return;
        }

        const footerCatBtn = e.target.closest('.footer-cat-btn');
        if (footerCatBtn) {
            seleccionarCategoria(footerCatBtn.dataset.filterCat);
            document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Carrito Drawer
    els.btnAbrirCarrito.addEventListener('click', () => toggleCarrito(true));
    els.btnCerrarCarrito.addEventListener('click', () => toggleCarrito(false));
    els.cartBackdrop.addEventListener('click', () => toggleCarrito(false));

    els.btnVaciarCarrito.addEventListener('click', () => {
        if (carrito.length === 0) return;
        carrito = [];
        guardarCarrito();
        renderizarCarrito();
        mostrarToast('Carrito vaciado');
    });

    els.btnPedirWhatsapp.addEventListener('click', enviarPedidoWhatsApp);

    els.cartItemsContainer.addEventListener('click', (e) => {
        const inc = e.target.closest('[data-inc-id]');
        const dec = e.target.closest('[data-dec-id]');
        const rem = e.target.closest('[data-rem-id]');

        if (inc) cambiarCantidad(Number(inc.dataset.incId), 1);
        if (dec) cambiarCantidad(Number(dec.dataset.decId), -1);
        if (rem) eliminarDelCarrito(Number(rem.dataset.remId));
    });

    // Menú móvil
    els.btnMenuMobile.addEventListener('click', () => toggleMenuMobile(true));
    els.btnCerrarMenuMobile.addEventListener('click', () => toggleMenuMobile(false));
    els.mobileBackdrop.addEventListener('click', () => toggleMenuMobile(false));
    els.mobileDrawer.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => toggleMenuMobile(false));
    });

    // Modal de Producto
    els.cerrarProductModal.addEventListener('click', cerrarModalProducto);
    els.productModalBackdrop.addEventListener('click', (e) => {
        if (e.target === els.productModalBackdrop) cerrarModalProducto();
    });

    // Modal Informativo
    els.cerrarInfoModal.addEventListener('click', cerrarModalInfo);
    els.infoModalBackdrop.addEventListener('click', (e) => {
        if (e.target === els.infoModalBackdrop) cerrarModalInfo();
    });

    // Modal de Testimonios
    els.btnAbrirTestimonio.addEventListener('click', () => {
        els.reviewModalBackdrop.classList.add('open');
        els.reviewModalBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });
    els.cerrarReviewModal.addEventListener('click', cerrarModalTestimonio);
    els.reviewModalBackdrop.addEventListener('click', (e) => {
        if (e.target === els.reviewModalBackdrop) cerrarModalTestimonio();
    });
    els.reviewForm.addEventListener('submit', agregarNuevoTestimonio);

    // Formulario de Contacto -> WhatsApp
    els.contactForm.addEventListener('submit', enviarConsultaContacto);

    // Botón volver arriba
    window.addEventListener('scroll', () => {
        els.btnScrollTop.hidden = window.scrollY < 420;
    });
    els.btnScrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleCarrito(false);
            toggleMenuMobile(false);
            cerrarModalProducto();
            cerrarModalInfo();
            cerrarModalTestimonio();
        }
    });
}

function seleccionarCategoria(categoria) {
    categoriaActual = categoria;
    els.filtrosCategoria.querySelectorAll('.cat-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === categoria);
    });
    renderizarCatalogo();
}

/* ---------- EQUIPOS DESTACADOS ---------- */
function renderizarDestacados() {
    const destacados = PRODUCTOS.filter(p => p.destacado);
    els.featuredGrid.innerHTML = destacados.map(prod => `
        <article class="featured-card">
            <div class="featured-top">
                <span class="featured-badge">${prod.tag || 'Destacado'}</span>
                <span class="featured-price">${formatearSoles(prod.precio)}</span>
            </div>
            <div class="featured-img-wrap" data-detail-id="${prod.id}">
                <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
            </div>
            <div>
                <h3>${prod.nombre}</h3>
                <p>${prod.descripcion}</p>
            </div>
            <div class="featured-actions">
                <button type="button" class="btn-detail-soft" data-detail-id="${prod.id}">
                    <i class="fa-regular fa-eye"></i> Leer más
                </button>
                <button type="button" class="btn-add-solid" data-add-id="${prod.id}">
                    <i class="fa-solid fa-cart-plus"></i> Agregar
                </button>
            </div>
        </article>
    `).join('');
}

/* ---------- CATÁLOGO ---------- */
function obtenerProductosFiltrados() {
    let lista = PRODUCTOS.filter(prod => {
        const coincideCat = categoriaActual === 'todos' || prod.categoria === categoriaActual;
        const texto = `${prod.nombre} ${prod.descripcion} ${prod.categoriaLabel} ${prod.presentacion} ${prod.beneficios.join(' ')}`.toLowerCase();
        const coincideTexto = textoBusqueda === '' || texto.includes(textoBusqueda);
        return coincideCat && coincideTexto;
    });

    if (ordenActual === 'menor-precio') {
        lista = [...lista].sort((a, b) => a.precio - b.precio);
    } else if (ordenActual === 'mayor-precio') {
        lista = [...lista].sort((a, b) => b.precio - a.precio);
    } else if (ordenActual === 'nombre-az') {
        lista = [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    }

    return lista;
}

function renderizarCatalogo() {
    const filtrados = obtenerProductosFiltrados();
    const hayFiltroActivo = categoriaActual !== 'todos' || textoBusqueda !== '' || ordenActual !== 'destacados';

    if (filtrados.length === 0) {
        els.productsGrid.innerHTML = '';
        els.emptyState.hidden = false;
        els.loadMoreWrap.hidden = true;
        els.contadorProductos.textContent = '0 productos encontrados';
        return;
    }

    els.emptyState.hidden = true;
    const visibles = (mostrarTodos || hayFiltroActivo) ? filtrados : filtrados.slice(0, INICIAL_MOSTRAR);

    els.productsGrid.innerHTML = visibles.map(prod => `
        <article class="product-card">
            <div class="product-thumb" data-detail-id="${prod.id}" title="Ver detalles de ${prod.nombre}">
                <span class="product-cat-badge">${prod.categoriaLabel}</span>
                ${prod.tag ? `<span class="product-tag-hot">${prod.tag}</span>` : ''}
                <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
            </div>

            <div class="product-body">
                <span class="product-presentation">${prod.presentacion}</span>
                <h3 class="product-title" data-detail-id="${prod.id}">${prod.nombre}</h3>
                <p class="product-desc">${prod.descripcion}</p>
            </div>

            <div class="product-footer">
                <div class="product-price-line">
                    <span class="product-price">${formatearSoles(prod.precio)}</span>
                    <span class="product-currency-note">Precio real S/</span>
                </div>
                <div class="product-btn-row">
                    <button type="button" class="btn-icon-detail" data-detail-id="${prod.id}" aria-label="Ver detalles de ${prod.nombre}" title="Ver beneficios y modo de uso">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                    <button type="button" class="btn-add-solid" data-add-id="${prod.id}">
                        <i class="fa-solid fa-cart-plus"></i> Agregar al carrito
                    </button>
                </div>
            </div>
        </article>
    `).join('');

    els.contadorProductos.textContent = `Mostrando ${visibles.length} de ${filtrados.length} productos`;

    if (hayFiltroActivo || filtrados.length <= INICIAL_MOSTRAR) {
        els.loadMoreWrap.hidden = true;
    } else {
        els.loadMoreWrap.hidden = false;
        els.btnVerMas.innerHTML = mostrarTodos
            ? '<i class="fa-solid fa-angles-up"></i> Mostrar menos productos'
            : `<i class="fa-solid fa-angles-down"></i> Cargar más (${filtrados.length - INICIAL_MOSTRAR} restantes)`;
    }
}

/* ---------- TESTIMONIALES ---------- */
function cargarTestimoniosSeguro() {
    try {
        const raw = localStorage.getItem('moraima_testimonios_v1');
        if (!raw) return [...TESTIMONIOS_INICIALES];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...TESTIMONIOS_INICIALES];
    } catch {
        return [...TESTIMONIOS_INICIALES];
    }
}

function renderizarTestimonios() {
    els.testimonialsGrid.innerHTML = testimonios.map(t => {
        const inicial = (t.nombre || 'C').trim().charAt(0).toUpperCase();
        const estrellasHtml = Array.from({ length: t.estrellas || 5 }, () => '<i class="fa-solid fa-star"></i>').join('');
        return `
            <article class="testimonial-card">
                <div class="testimonial-top">
                    <div class="stars" aria-label="${t.estrellas} estrellas">${estrellasHtml}</div>
                    ${t.producto ? `<span class="testimonial-product-pill">${escaparHtml(t.producto)}</span>` : ''}
                </div>
                <p>${escaparHtml(t.comentario)}</p>
                <div class="testimonial-author">
                    <div class="author-avatar">${inicial}</div>
                    <div>
                        <h4>${escaparHtml(t.nombre)}</h4>
                        <span>Cliente verificada/o</span>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function agregarNuevoTestimonio(e) {
    e.preventDefault();
    const nombre = document.getElementById('rev-nombre').value.trim();
    const producto = document.getElementById('rev-producto').value.trim() || 'Productos Tiens';
    const estrellas = Number(document.getElementById('rev-estrellas').value) || 5;
    let comentario = document.getElementById('rev-comentario').value.trim();

    if (!nombre || !comentario) return;
    if (!comentario.startsWith('"')) comentario = `"${comentario}"`;

    testimonios.unshift({ nombre, producto, estrellas, comentario });
    localStorage.setItem('moraima_testimonios_v1', JSON.stringify(testimonios));
    renderizarTestimonios();
    els.reviewForm.reset();
    cerrarModalTestimonio();
    mostrarToast('¡Gracias! Tu testimonio fue publicado.');
}

function cerrarModalTestimonio() {
    els.reviewModalBackdrop.classList.remove('open');
    els.reviewModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

/* ---------- CONTACTO -> WHATSAPP ---------- */
function enviarConsultaContacto(e) {
    e.preventDefault();
    const nombre = document.getElementById('contacto-nombre').value.trim();
    const ciudad = document.getElementById('contacto-ciudad').value.trim();
    const interes = document.getElementById('contacto-interes').value;
    const mensaje = document.getElementById('contacto-mensaje').value.trim();

    if (!nombre || !ciudad || !mensaje) return;

    const texto = `Hola Moraima! Mi nombre es ${nombre} (${ciudad}).\nTema: ${interes}\nConsulta: ${mensaje}`;
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    mostrarToast('Abriendo WhatsApp con tu consulta...');
}

/* ---------- CARRITO ---------- */
function cargarCarritoSeguro() {
    try {
        const raw = localStorage.getItem('moraima_carrito_v2');
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(item =>
            item && typeof item.id === 'number' && typeof item.cantidad === 'number' && item.cantidad > 0
        );
    } catch {
        return [];
    }
}

function guardarCarrito() {
    localStorage.setItem('moraima_carrito_v2', JSON.stringify(carrito));
}

function agregarAlCarrito(id, cantidad = 1) {
    const prod = PRODUCTOS.find(p => p.id === id);
    if (!prod) return;

    const existente = carrito.find(item => item.id === id);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ id, cantidad });
    }

    guardarCarrito();
    renderizarCarrito();
    mostrarToast(`"${prod.nombre}" agregado al carrito`);
}

function cambiarCantidad(id, delta) {
    const item = carrito.find(i => i.id === id);
    if (!item) return;

    item.cantidad += delta;
    if (item.cantidad <= 0) {
        carrito = carrito.filter(i => i.id !== id);
    }

    guardarCarrito();
    renderizarCarrito();
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(i => i.id !== id);
    guardarCarrito();
    renderizarCarrito();
}

function renderizarCarrito() {
    const totalUnidades = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    els.cartCount.textContent = totalUnidades;
    els.drawerCountLabel.textContent = `(${totalUnidades})`;

    if (carrito.length === 0) {
        els.cartItemsContainer.innerHTML = `
            <div class="cart-empty-box">
                <i class="fa-solid fa-basket-shopping"></i>
                <h4>Tu carrito está vacío</h4>
                <p>Agrega tus productos Tiens favoritos del catálogo para calcular tu total y pedir por WhatsApp.</p>
            </div>
        `;
        els.cartDrawerFooter.hidden = true;
        els.cartTotal.textContent = 'S/ 0.00';
        return;
    }

    els.cartDrawerFooter.hidden = false;
    let totalMonto = 0;

    els.cartItemsContainer.innerHTML = carrito.map(item => {
        const prod = PRODUCTOS.find(p => p.id === item.id);
        if (!prod) return '';
        const subtotal = prod.precio * item.cantidad;
        totalMonto += subtotal;

        return `
            <div class="cart-item-row">
                <img src="${prod.imagen}" alt="${prod.nombre}">
                <div class="cart-item-info">
                    <h4>${prod.nombre}</h4>
                    <div class="cart-item-unit">${formatearSoles(prod.precio)} c/u</div>
                    <div class="cart-item-controls">
                        <div class="qty-stepper">
                            <button type="button" data-dec-id="${prod.id}" aria-label="Disminuir cantidad">−</button>
                            <span>${item.cantidad}</span>
                            <button type="button" data-inc-id="${prod.id}" aria-label="Aumentar cantidad">+</button>
                        </div>
                        <span class="cart-item-subtotal">${formatearSoles(subtotal)}</span>
                        <button type="button" class="btn-remove-item" data-rem-id="${prod.id}" aria-label="Eliminar ${prod.nombre}">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    els.cartTotal.textContent = formatearSoles(totalMonto);
}

function enviarPedidoWhatsApp() {
    if (carrito.length === 0) return;

    const cliente = els.clienteNombre.value.trim();
    const metodoPago = els.clientePago.value;
    let total = 0;

    const lineas = carrito.map(item => {
        const prod = PRODUCTOS.find(p => p.id === item.id);
        if (!prod) return '';
        const sub = prod.precio * item.cantidad;
        total += sub;
        return `• ${item.cantidad}x ${prod.nombre} (${formatearSoles(prod.precio)} c/u) = ${formatearSoles(sub)}`;
    }).filter(Boolean);

    let mensaje = `Hola Moraima! Quisiera realizar el siguiente pedido de productos Tiens:\n\n${lineas.join('\n')}\n\n*Total estimado: ${formatearSoles(total)}*\nMétodo de pago: ${metodoPago}`;
    if (cliente) {
        mensaje += `\nNombre / Distrito: ${cliente}`;
    }
    mensaje += '\n\n¿Me confirmas disponibilidad y coordinación de envío?';

    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

/* ---------- MODALES Y DRAWERS ---------- */
function toggleCarrito(abrir) {
    els.cartDrawer.classList.toggle('open', abrir);
    els.cartBackdrop.classList.toggle('open', abrir);
    els.cartDrawer.setAttribute('aria-hidden', String(!abrir));
    document.body.style.overflow = abrir ? 'hidden' : '';
}

function toggleMenuMobile(abrir) {
    els.mobileDrawer.classList.toggle('open', abrir);
    els.mobileBackdrop.classList.toggle('open', abrir);
    els.mobileDrawer.setAttribute('aria-hidden', String(!abrir));
    els.btnMenuMobile.setAttribute('aria-expanded', String(abrir));
    document.body.style.overflow = abrir ? 'hidden' : '';
}

function abrirModalProducto(id) {
    const prod = PRODUCTOS.find(p => p.id === id);
    if (!prod) return;

    const waTexto = encodeURIComponent(`Hola Moraima, deseo consultar sobre el producto "${prod.nombre}" (${formatearSoles(prod.precio)}).`);

    els.productModalBody.innerHTML = `
        <div class="modal-img-box">
            <img src="${prod.imagen}" alt="${prod.nombre}">
        </div>
        <div class="modal-details">
            <span class="section-eyebrow">${prod.categoriaLabel}</span>
            <h2 id="modal-product-title">${prod.nombre}</h2>
            <p class="product-presentation" style="margin-bottom:6px;">${prod.presentacion}</p>
            <div class="modal-price">${formatearSoles(prod.precio)}</div>
            <p class="modal-desc">${prod.descripcion}</p>
            <ul class="modal-benefits">
                ${prod.beneficios.map(b => `<li><i class="fa-solid fa-circle-check"></i> <span>${b}</span></li>`).join('')}
            </ul>
            <div class="modal-usage">
                <strong><i class="fa-solid fa-spoon"></i> Modo de uso sugerido:</strong><br>
                ${prod.modoUso}
            </div>
            <div class="modal-actions-row">
                <button type="button" class="btn-primary" id="modal-btn-agregar">
                    <i class="fa-solid fa-cart-plus"></i> Agregar al carrito
                </button>
                <a href="https://wa.me/${WHATSAPP_NUMERO}?text=${waTexto}" target="_blank" rel="noopener noreferrer" class="btn-outline">
                    <i class="fa-brands fa-whatsapp"></i> Consultar
                </a>
            </div>
        </div>
    `;

    document.getElementById('modal-btn-agregar').addEventListener('click', () => {
        agregarAlCarrito(prod.id, 1);
        cerrarModalProducto();
    });

    els.productModalBackdrop.classList.add('open');
    els.productModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function cerrarModalProducto() {
    els.productModalBackdrop.classList.remove('open');
    els.productModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function abrirModalInfo(clave) {
    const info = INFO_MODALES[clave];
    if (!info) return;

    els.infoModalBody.innerHTML = `
        <h3 id="info-modal-title">${info.titulo}</h3>
        ${info.html}
    `;
    els.infoModalBackdrop.classList.add('open');
    els.infoModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function cerrarModalInfo() {
    els.infoModalBackdrop.classList.remove('open');
    els.infoModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

/* ---------- UTILIDADES ---------- */
function formatearSoles(valor) {
    return `S/ ${valor.toLocaleString('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
}

function escaparHtml(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

function mostrarToast(texto) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${escaparHtml(texto)}</span>`;
    els.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.2s ease';
        setTimeout(() => toast.remove(), 220);
    }, 2400);
}
