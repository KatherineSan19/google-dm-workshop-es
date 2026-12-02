// Las reglas del ascensor. El modelo elige un piso. Si el ascensor va o no depende de estas reglas.

/**
 * Aplica las reglas del ascensor a la respuesta de un modelo.
 *
 * @param answer - Lo que respondió el modelo: { id, label, confidence, probabilities }.
 * @param allFloors - Todos los pisos del edificio: [ { id, number, name, description, closed } ].
 * @param threshold - Qué tan seguro tiene que estar el modelo, de 0 a 1.
 * @returns El piso al que va el ascensor, o nada cuando se queda donde está.
 */
export function plan( answer, allFloors, threshold ) {
	// El modelo responde con el id de un piso en `label`, como 'piso_3'. find() devuelve el piso que tiene ese id.
	const pickedFloor = allFloors.find( ( floor ) => floor.id === answer.label );

	// Acá escribís las reglas en el taller. Hasta entonces el ascensor va a cualquier piso que elija el modelo.

	return pickedFloor;
}
