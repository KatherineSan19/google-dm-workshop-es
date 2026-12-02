// The buildings that "Llenalo por mí" offers.
// Each one fills the floors between the entrance and the terrace, bottom first.
// A description says what is on the floor and then what people say when they go there.
// `icon` is the name of the building's icon in view.js.
export const PRESETS = [
	{
		name: 'Hospital',
		icon: 'hospital',
		floors: [
			{
				name: 'Emergencias',
				description: 'Atención urgente a cualquier hora. Tuve un accidente, me corté, me siento muy mal, necesito un médico ya.',
			},
			{
				name: 'Laboratorio',
				description: 'Análisis de sangre y de orina. Vengo a sacarme sangre, a dejar una muestra, a buscar mis resultados.',
			},
			{
				name: 'Pediatría',
				description: 'Médicos de niños y bebés. Mi hijo tiene fiebre, traigo a la bebé a su control, vacunas para niños.',
			},
			{
				name: 'Traumatología',
				description: 'Huesos, músculos y golpes. Me doblé el tobillo, me duele la rodilla, creo que me quebré un brazo.',
			},
			{
				name: 'Cardiología',
				description: 'Médicos del corazón. Me duele el pecho, tengo la presión alta, vengo a un electrocardiograma.',
			},
			{
				name: 'Maternidad',
				description: 'Embarazos y partos. Mi esposa va a dar a luz, vengo a una ecografía, visito a un recién nacido.',
			},
		],
	},
	{
		name: 'Centro comercial',
		icon: 'mall',
		floors: [
			{
				name: 'Supermercado',
				description: 'Comida y cosas para la casa. Tengo que comprar leche, pan, frutas, detergente, las compras de la semana.',
			},
			{
				name: 'Ropa y zapatos',
				description: 'Tiendas de ropa y calzado. Busco una camisa, necesito zapatillas, quiero probarme un pantalón.',
			},
			{
				name: 'Electrónica',
				description: 'Celulares, computadoras y televisores. Se me rompió el teléfono, busco un cargador, quiero una laptop.',
			},
			{
				name: 'Juguetería',
				description: 'Juguetes y juegos para niños. Busco un regalo para mi sobrino, una muñeca, un juego de mesa.',
			},
			{
				name: 'Patio de comidas',
				description: 'Restaurantes y comida rápida. Tengo hambre, quiero almorzar, vamos por una hamburguesa o una pizza.',
			},
			{
				name: 'Cine',
				description: 'Salas de cine. Vengo a ver una película, tengo entradas para la función de la noche.',
			},
		],
	},
	{
		name: 'Oficinas',
		icon: 'offices',
		floors: [
			{
				name: 'Dentista',
				description: 'Consultorio dental. Tengo cita con la dentista, me duele una muela, vengo a una limpieza de dientes.',
			},
			{
				name: 'Estudio contable',
				description: 'Contadores. Vengo a ver a mi contador, tengo que pagar impuestos, traigo las facturas de mi negocio.',
			},
			{
				name: 'Gimnasio',
				description: 'Aparatos, pesas y clases. Vengo a entrenar, a hacer ejercicio, tengo clase de yoga.',
			},
			{
				name: 'Escuela de idiomas',
				description: 'Clases de inglés, portugués y francés. Tengo clase de inglés, quiero aprender otro idioma.',
			},
			{
				name: 'Veterinaria',
				description: 'Consultas y vacunas para perros y gatos. Mi gato está enfermo, traigo al perro a vacunar.',
			},
			{
				name: 'Agencia de diseño',
				description: 'Diseño de logos y sitios web. Tengo una reunión con los diseñadores, vengo por el logo de mi marca.',
			},
		],
	},
];
