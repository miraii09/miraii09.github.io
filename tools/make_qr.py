# Makes a QR code for the portfolio address, in the palette colours.
# Usage:  python tools/make_qr.py https://miraii09.github.io/
# Needs:  pip install qrcode pillow
import sys
import qrcode

url = sys.argv[1] if len(sys.argv) > 1 else 'https://miraii09.github.io/'
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=24, border=4)
qr.add_data(url)
qr.make(fit=True)
# Dark red wine on oat milk: enough contrast for every phone camera.
img = qr.make_image(fill_color='#5c0e1a', back_color='#F2E0D2')
img.save('qr-portfolio.png')
print('Saved qr-portfolio.png for', url)
