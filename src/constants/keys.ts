export enum REALM_SCHEMA_NAMES {
  CHAT = 'Chat',
  GROUP = 'Group',
  MESSAGE = 'Message',
  CONTACT = 'Contact',
  PROFILE = 'Profile',
}

export enum KEYSTORE_SERVICE_NAMES {
  PIN_SERVICE = 'PIN_SERVICE',
  MASTER_KEY_SERVICE = 'MASTER_KEY_SERVICE',
}

export enum ASYNC_STORAGE_KEYS {
  BIOMETRICS_ENABLED = 'BIOMETRICS_ENABLED',
  PIN = 'PIN',
  MASTER_KEY = 'MASTER_KEY',
  FAILED_PIN_ATTEMPTS = 'FAILED_PIN_ATTEMPTS',
  TOTAL_FAILED_LOGIN_ATTEMPTS = 'TOTAL_FAILED_LOGIN_ATTEMPTS',
  SET_UP_COMPLETED = 'SET_UP_COMPLETED',
  PROFILE = 'PROFILE',
  NOTIFICATIONS_TOKEN = 'NOTIFICATIONS_TOKEN',
}

export enum MESSAGE_TYPES {
  CONNECT = 'connect',
  DISCONNECT = 'disconnect',
  SERVER_HANDSHAKE_OFFER = 'server handshake offer',
  SERVER_HANDSHAKE_ACCEPT = 'server handshake accept',
  CLIENT_HANDSHAKE_OFFER = 'client handshake offer',
  CLIENT_HANDSHAKE_ACCEPT = 'client handshake accept',
  QR_CODE_ID_RESPONSE = 'qr code id response',
  CLIENT_CONNECTION_COMPLETED = 'client connection completed',
  CLIENT_CONNECTION_FAILED = 'client connection failed',
  QR_CODE_ID_ERROR = 'qr code id error',
  UPDATE_PUSH_NOTIFICATION_TOKEN = 'update push notification token',
}
