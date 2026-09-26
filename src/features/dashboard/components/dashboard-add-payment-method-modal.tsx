"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button, CheckboxField, FormField, Modal, TextInput } from "@/components/ui";

/** Control ids, so `FormField` can bind each label to the right input. */
const PAYMENT_FIELD_IDS = {
  nameOnCard: "payment-name-on-card",
  cardNumber: "payment-card-number",
  expiryDate: "payment-expiry-date",
  cvc: "payment-cvc",
  isDefault: "payment-is-default",
} as const;

interface CardDraft {
  nameOnCard: string;
  cardNumber: string;
  expiryDate: string;
  cvc: string;
  /** The design shows this consent already ticked. */
  isDefault: boolean;
}

const EMPTY_CARD_DRAFT: CardDraft = {
  nameOnCard: "",
  cardNumber: "",
  expiryDate: "",
  cvc: "",
  isDefault: true,
};

/**
 * The design rounds card inputs to the tile radius and sizes them at 47px,
 * rather than the 48px-plus control default the auth forms use.
 */
const CARD_INPUT_CLASS = "h-[2.9375rem] rounded-tile";

interface AddPaymentMethodModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * "Add Payment Method" dialog.
 *
 * Opened from the Payment Methods card on Profile & Settings. It is a modal
 * rather than a screen of its own because it is one short step that belongs to
 * the card listing the saved methods - there is no second thing to do on it and
 * nothing to navigate to afterwards.
 */
export function DashboardAddPaymentMethodModal({
  open,
  onClose,
}: AddPaymentMethodModalProps): ReactNode {
  const [card, setCard] = useState<CardDraft>(EMPTY_CARD_DRAFT);

  function setField<Field extends keyof CardDraft>(field: Field, value: CardDraft[Field]): void {
    setCard((current) => ({ ...current, [field]: value }));
  }

  /** Clears the draft, so card details never outlive the dialog. */
  function handleClose(): void {
    setCard(EMPTY_CARD_DRAFT);
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    /*
     * TODO: hand the draft to the payment provider for tokenisation and POST the
     * token to the billing service. Until that integration lands there is no
     * card to add, so submitting only dismisses the dialog. The form is a real
     * form regardless, so the browser's autofill and password managers behave.
     */
    event.preventDefault();
    handleClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Payment Method"
      className="max-w-[32.4375rem]"
    >
      <form className="grid gap-[1.125rem]" onSubmit={handleSubmit}>
        <FormField id={PAYMENT_FIELD_IDS.nameOnCard} label="Name on Card">
          <TextInput
            id={PAYMENT_FIELD_IDS.nameOnCard}
            name="nameOnCard"
            autoComplete="cc-name"
            placeholder="John Doe"
            value={card.nameOnCard}
            onChange={(event) => setField("nameOnCard", event.target.value)}
            className={CARD_INPUT_CLASS}
          />
        </FormField>

        <FormField id={PAYMENT_FIELD_IDS.cardNumber} label="Card Number">
          <TextInput
            id={PAYMENT_FIELD_IDS.cardNumber}
            name="cardNumber"
            autoComplete="cc-number"
            inputMode="numeric"
            placeholder="1234 5678 9012 3456"
            value={card.cardNumber}
            onChange={(event) => setField("cardNumber", event.target.value)}
            className={CARD_INPUT_CLASS}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id={PAYMENT_FIELD_IDS.expiryDate} label="Expiry Date">
            <TextInput
              id={PAYMENT_FIELD_IDS.expiryDate}
              name="expiryDate"
              autoComplete="cc-exp"
              inputMode="numeric"
              placeholder="MM / YY"
              value={card.expiryDate}
              onChange={(event) => setField("expiryDate", event.target.value)}
              className={CARD_INPUT_CLASS}
            />
          </FormField>

          <FormField id={PAYMENT_FIELD_IDS.cvc} label="CVC">
            <TextInput
              id={PAYMENT_FIELD_IDS.cvc}
              name="cvc"
              autoComplete="cc-csc"
              inputMode="numeric"
              placeholder="123"
              value={card.cvc}
              onChange={(event) => setField("cvc", event.target.value)}
              className={CARD_INPUT_CLASS}
            />
          </FormField>
        </div>

        <CheckboxField
          id={PAYMENT_FIELD_IDS.isDefault}
          checked={card.isDefault}
          onCheckedChange={(checked) => setField("isDefault", checked)}
        >
          Set as default payment method
        </CheckboxField>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Button variant="secondary" className="w-full" onClick={handleClose}>
            Cancel
          </Button>

          <Button type="submit" className="w-full">
            Save Card
          </Button>
        </div>
      </form>
    </Modal>
  );
}
