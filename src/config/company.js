// Replace null values only with verified company details. Null registration values are hidden.
export const company = {
  name: 'UniZem International',
  email: 'mirza@unizem.com', // e.g. sales@yourdomain.com
  phone: 7276605779, // e.g. +91XXXXXXXXXX
  whatsappNumber: 7276605779, // digits only, include country code; no + or spaces
  registeredAddress: 'mumbai, india', // e.g. 123, Street Name, City, State, Country
  registrations: {
    iec: 15689865, // [IEC NUMBER]
    spicesBoardCres: 984328765, // [SPICES BOARD CRES NUMBER]
    fssai: 54124558, // [FSSAI NUMBER]
    gst: 98762356, // [GST NUMBER]
  },
  formEndpoint: 22, // [FORM ENDPOINT: Formspree URL or your serverless endpoint]
  recaptchaSiteKey: 33, // Optional: [RECAPTCHA SITE KEY]
  sampleLabReportUrl: 234234, // [PLACEHOLDER]; hidden until a real report is uploaded
};
