export const prorate = (amount, years) => {
    if (!amount || amount <= 0) return 0;
    return amount / (years * 12);
};

export const formatCurrency = (val, region) => {
    const symbols = { EU: '€', USA: '$', CA: 'CA$' };
    return `${val.toFixed(2)} ${symbols[region]}`;
};