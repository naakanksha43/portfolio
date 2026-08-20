"use client";

import { useState } from "react";
import RevealSection from "./RevealSection";

const snippets = {
  before: `function PaymentForm() {
  return (
    <div className="payment-container">
      <input type="text" placeholder="Card Number" />
      <input type="text" placeholder="Expiry" />
      <input type="text" placeholder="CVV" />
      <button>Submit</button>
    </div>
  );
}`,
  after: `function PaymentForm() {
  const { register, handleSubmit } = useForm();
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PaymentField 
        label="Card Number" 
        {...register('cardNumber')} 
      />
      <div className="row">
        <PaymentField 
          label="Expiry" 
          {...register('expiry')} 
        />
        <PaymentField 
          label="CVV" 
          {...register('cvv')} 
        />
      </div>
      <Button type="submit">Submit</Button>
    </form>
  );
}`,
};

export default function Craft() {
  const [tab, setTab] = useState<"before" | "after">("before");

  return (
    <RevealSection id="craft" className="bg-surface py-[110px]">
      <div className="max-w-[920px] mx-auto px-8">
        <h2 className="font-display font-semibold text-2xl mb-3">
          How I build UI
        </h2>
        <p className="text-sm text-text-secondary max-w-[500px] mb-9">
          A quick look at component thinking — swap this for a real
          before/after or code walkthrough.
        </p>

        <div className="bg-bg border border-border rounded-card overflow-hidden">
          <div className="flex border-b border-border">
            {(["before", "after"] as const).map((key) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`px-5 py-3 text-[13px] transition-colors duration-300 border-b-2 ${
                  tab === key
                    ? "text-text-primary border-accent"
                    : "text-text-muted border-transparent"
                }`}
              >
                {key}
              </button>
            ))}
          </div>
          <pre className="p-6 font-mono text-xs text-text-secondary leading-loose overflow-x-auto">
            {snippets[tab]}
          </pre>
        </div>
      </div>
    </RevealSection>
  );
}
