export interface NftApiItem {
  id: string;
  contract_address: string;
  name: string;
  asset_platform_id: string;
  symbol: string;
}

export interface NftCard {
  id: string;
  name: string;
  currentBid: number;
  endTime: number;
  imageIndex: number;
}
