/** Import-safe checkout arithmetic shared with public MCP policy answers. */
export const CARD_FEE_RATE = 0.04;
export const cardFee = (amount: number) => Math.round(amount * CARD_FEE_RATE);