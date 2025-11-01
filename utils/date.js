// cette function prend la date d'expiration d'un produit et la compare avec une reference 

export const isExpired = ((isoDate, ref = new Date() ) => new Date(isoDate) < ref );

