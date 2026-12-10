import QRCode from 'qrcode'

/**
 * A QR code drawn on the server from the same URL as the button beside it,
 * so the two can never point to different places.
 */
export default async function RegistrationQr({ value, label }: { value: string; label: string }) {
  const svg = await QRCode.toString(value, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 2,
    color: { dark: '#000000', light: '#FFFFFF' },
  })
  return (
    <span
      role="img"
      aria-label={label}
      className="block w-[200px] h-[200px] [&>svg]:w-full [&>svg]:h-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
