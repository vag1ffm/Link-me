"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
  PayPalButtons,
  type PayPalButtonsComponentProps,
  usePayPalScriptReducer,
} from "@paypal/react-paypal-js"
import { AccordionContent } from "@/components/ui/accordion"

function Message({ content }: { content: string }) {
  return <p className="mt-4 text-sm text-[#a3c5e6]/80">{content}</p>
}

type PayPalCheckoutProps = {
  paypalPlanId: string
  planName: string
  onSuccess: (subscriptionDetails: PayPalSubscriptionDetails) => void
  onCancel?: () => void
}

interface PayPalSubscriptionDetails {
  id?: string
  status?: string
  create_time?: string
  subscriber?: {
    name?: {
      given_name?: string
      surname?: string
    }
    email_address?: string
  }
}

const ButtonWrapper: React.FC<{
  paypalPlanId: string
  planName: string
  onSuccess: (subscriptionDetails: PayPalSubscriptionDetails) => void
  onCancel?: () => void
  setMessage: (message: string) => void
  setError: (error: Error | null) => void
}> = ({ paypalPlanId, planName, onSuccess, onCancel, setMessage, setError }) => {
  const [{ options }, dispatch] = usePayPalScriptReducer()

  useEffect(() => {
    if (options.intent !== "subscription") {
      dispatch({
        type: "resetOptions" as any,
        value: {
          ...options,
          intent: "subscription",
        },
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const createSubscription: PayPalButtonsComponentProps["createSubscription"] = (data, actions) => {
    return actions.subscription
      .create({
        plan_id: paypalPlanId,
      })
      .then((orderId) => {
        return orderId
      })
  }

  const onApprove: PayPalButtonsComponentProps["onApprove"] = async (data, actions) => {
    if (actions.subscription) {
      try {
        const details = await actions.subscription.get()
        const subscriptionDetails = details as PayPalSubscriptionDetails
        const name =
          subscriptionDetails?.subscriber?.name?.given_name ||
          subscriptionDetails?.subscriber?.email_address ||
          "Customer"
        setMessage(`Subscription activated for ${name}`)
        onSuccess(subscriptionDetails)
      } catch (error) {
        setError(error instanceof Error ? error : new Error("An unknown error occurred"))
        setMessage("Subscription activation failed. Please try again.")
      }
    }
  }

  const onError: PayPalButtonsComponentProps["onError"] = (err) => {
    console.error("PayPal Subscription onError", err)
    const errorMessage =
      err instanceof Error ? err.message : "An unknown error occurred"
    setError(new Error(errorMessage))
    setMessage(`PayPal error: ${errorMessage}`)
  }

  const onCancelHandler: PayPalButtonsComponentProps["onCancel"] = (data) => {
    setMessage("Subscription cancelled")
    onCancel?.()
  }

  return (
    <PayPalButtons
      createSubscription={createSubscription}
      onApprove={onApprove}
      onError={onError}
      onCancel={onCancelHandler}
      style={{
        shape: "rect",
        layout: "vertical",
        color: "white",
        label: "subscribe",
      }}
    />
  )
}

const PayPalCheckout: React.FC<PayPalCheckoutProps> = ({
  paypalPlanId,
  planName,
  onSuccess,
  onCancel,
}) => {
  const [message, setMessage] = useState("")
  const [error, setError] = useState<Error | null>(null)

  return (
    <AccordionContent className="w-full">
      <div className="space-y-4">
        <div className="text-center mb-4">
          <p className="text-[#a3c5e6]/80 text-sm">
            Subscribe to {planName} plan securely with PayPal
          </p>
        </div>

        {/* Светлый "колодец" только под PayPal */}
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <ButtonWrapper
            paypalPlanId={paypalPlanId}
            planName={planName}
            onSuccess={onSuccess}
            onCancel={onCancel}
            setMessage={setMessage}
            setError={setError}
          />
        </div>

        {message && <Message content={message} />}
        {error && (
          <div className="mt-4 text-red-400 text-sm">Error: {error.message}</div>
        )}
      </div>
    </AccordionContent>
  )
}

export default PayPalCheckout
export type { PayPalSubscriptionDetails }
