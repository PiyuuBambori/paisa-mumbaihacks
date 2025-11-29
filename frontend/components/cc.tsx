"use client";

import TiltedCard from "@/components/TiltedCard";

export interface WalletCard {
  id: number;
  image: string;
  card_number: string;
  holder: string;
  expiry: string;
}

export default function CredCard({ card }: { card: WalletCard }) {
  return (
    <TiltedCard
      imageSrc={card.image}
      altText="Card"
      containerHeight="260px"
      containerWidth="420px"
      imageHeight="260px"
      imageWidth="420px"
      rotateAmplitude={12}
      scaleOnHover={0.92}
      showMobileWarning={false}
      displayOverlayContent={true}
      overlayContent={
        <div className="absolute inset-0 flex flex-col justify-between p-4 text-white rounded-3xl bg-black/40 backdrop-blur-sm">
          <h3 className="wallet-heading-font text-lg font-semibold">Paisa</h3>
          <h1 className="wallet-body-font font-semibold tracking-widest">{card.card_number}</h1>
          <div>
            <p className="wallet-body-font text-base">{card.holder}</p>
            <p className="wallet-body-font text-sm opacity-75">{card.expiry}</p>
          </div>
        </div>
      }
    />
  );
}
