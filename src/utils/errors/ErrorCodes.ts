export enum ErrorCodes {
  // General Errors
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',

  // Realm Errors
  REALM_WRITE_ERROR = 'REALM_WRITE_ERROR',
  REALM_READ_ERROR = 'REALM_READ_ERROR',
  REALM_DELETE_ERROR = 'REALM_DELETE_ERROR',
  REALM_CREATE_ERROR = 'REALM_CREATE_ERROR',

  // Messaging Errors
  PACK_MESSAGE_ERROR = 'PACK_MESSAGE_ERROR',
  UNPACK_MESSAGE_ERROR = 'UNPACK_MESSAGE_ERROR',
  SEND_MESSAGE_ERROR = 'SEND_MESSAGE_ERROR',
  RECEIVE_MESSAGE_ERROR = 'RECEIVE_MESSAGE_ERROR',
  DELETE_MESSAGE_ERROR = 'DELETE_MESSAGE_ERROR',
  MESSAGE_NOT_FOUND = 'MESSAGE_NOT_FOUND',
  MESSAGE_ACK_ERROR = 'MESSAGE_ACK_ERROR',
  REACTION_NOT_FOUND = 'REACTION_NOT_FOUND',

  // Socket Errors
  SOCKET_SEND_ERROR = 'SOCKET_SEND_ERROR',
  SOCKET_RECEIVE_ERROR = 'SOCKET_RECEIVE_ERROR',

  // DIDComm Errors
  DID_RESOLVER_ERROR = 'DID_RESOLVER_ERROR',
  SECRETS_RESOLVER_ERROR = 'SECRETS_RESOLVER_ERROR',

  // Cryptography Errors
  GENERATE_KEYPAIR_ERROR = 'GENERATE_KEYPAIR_ERROR',
  ENCRYPTION_ERROR = 'ENCRYPTION_ERROR',
  DECRYPTION_ERROR = 'DECRYPTION_ERROR',
  HASHING_ERROR = 'HASHING_ERROR',
  GENERATE_PEER_DID_ERROR = 'GENERATE_PEER_DID_ERROR',
  GENERATE_RANDOM_BYTES_ERROR = 'GENERATE_RANDOM_BYTES_ERROR',
  BASE64_DECODE_ERROR = 'BASE64_DECODE_ERROR',
  BASE64_ENCODE_ERROR = 'BASE64_ENCODE_ERROR',
  GENERATE_UUID_ERROR = 'GENERATE_UUID_ERROR',

  // Validation Errors
  INVALID_INPUT_ERROR = 'INVALID_INPUT_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',

  // Mnemonic Errors
  MNEMONIC_GENERATE_ERROR = 'MNEMONIC_GENERATE_ERROR',
  MNEMONIC_DERIVE_ERROR = 'MNEMONIC_DERIVE_ERROR',
  MNEMONIC_VALIDATE_ERROR = 'MNEMONIC_VALIDATE_ERROR',
  MNEMONIC_TO_SEED_ERROR = 'MNEMONIC_TO_SEED_ERROR',

  // Contact and Chat Errors
  CONTACT_NOT_FOUND = 'CONTACT_NOT_FOUND',
  CHAT_NOT_FOUND = 'CHAT_NOT_FOUND',
  DELETE_CHAT_ERROR = 'DELETE_CHAT_ERROR',
  DELETE_CONTACT_ERROR = 'DELETE_CONTACT_ERROR',
  START_CHAT_ERROR = 'START_CHAT_ERROR',

  // REST API Errors
  POST_DATA_ERROR = 'POST_DATA_ERROR',
  GET_DATA_ERROR = 'GET_DATA_ERROR',

  // Server Handshake Errors
  SERVER_HANDSHAKE_ERROR = 'SERVER_HANDSHAKE_ERROR',

  // Async Storage Errors
  ASYNC_STORAGE_SET_ERROR = 'ASYNC_STORAGE_SET_ERROR',
  ASYNC_STORAGE_GET_ERROR = 'ASYNC_STORAGE_GET_ERROR',
  ASYNC_STORAGE_DELETE_ERROR = 'ASYNC_STORAGE_DELETE_ERROR',
  ASYNC_STORAGE_SECURE_SET_ERROR = 'ASYNC_STORAGE_SECURE_SET_ERROR',
  ASYNC_STORAGE_SECURE_GET_ERROR = 'ASYNC_STORAGE_SECURE_GET_ERROR',
}

export const ErrorMessages: { [key in ErrorCodes]: string } = {
  // General Errors
  [ErrorCodes.UNKNOWN_ERROR]: 'An unknown error has occurred.',

  // Realm Errors
  [ErrorCodes.REALM_WRITE_ERROR]: 'Failed to write data to the Realm database.',
  [ErrorCodes.REALM_READ_ERROR]: 'Failed to read data from the Realm database.',
  [ErrorCodes.REALM_DELETE_ERROR]:
    'Failed to delete data from the Realm database.',
  [ErrorCodes.REALM_CREATE_ERROR]:
    'Failed to create data in the Realm database.',

  // Messaging Errors
  [ErrorCodes.PACK_MESSAGE_ERROR]: 'Failed to pack the message.',
  [ErrorCodes.UNPACK_MESSAGE_ERROR]: 'Failed to unpack the message.',
  [ErrorCodes.SEND_MESSAGE_ERROR]: 'Failed to send the message.',
  [ErrorCodes.RECEIVE_MESSAGE_ERROR]: 'Failed to receive the message.',
  [ErrorCodes.DELETE_MESSAGE_ERROR]: 'Failed to delete the message.',
  [ErrorCodes.MESSAGE_NOT_FOUND]: 'The specified message was not found.',
  [ErrorCodes.MESSAGE_ACK_ERROR]: 'Failed to acknowledge the message.',
  [ErrorCodes.REACTION_NOT_FOUND]: 'The specified reaction was not found.',

  // Socket Errors
  [ErrorCodes.SOCKET_SEND_ERROR]: 'Failed to send data over the socket.',
  [ErrorCodes.SOCKET_RECEIVE_ERROR]: 'Failed to receive data from the socket.',

  // DIDComm Errors
  [ErrorCodes.DID_RESOLVER_ERROR]: 'Failed to resolve the DID.',
  [ErrorCodes.SECRETS_RESOLVER_ERROR]: 'Failed to resolve secrets.',

  // Cryptography Errors
  [ErrorCodes.GENERATE_KEYPAIR_ERROR]: 'Failed to generate key pair.',
  [ErrorCodes.ENCRYPTION_ERROR]: 'Failed to encrypt data.',
  [ErrorCodes.DECRYPTION_ERROR]: 'Failed to decrypt data.',
  [ErrorCodes.HASHING_ERROR]: 'Failed to hash data.',
  [ErrorCodes.GENERATE_PEER_DID_ERROR]: 'Failed to generate peer DID.',
  [ErrorCodes.GENERATE_RANDOM_BYTES_ERROR]: 'Failed to generate random bytes.',
  [ErrorCodes.BASE64_DECODE_ERROR]: 'Failed to decode base64 data.',
  [ErrorCodes.BASE64_ENCODE_ERROR]: 'Failed to encode data to base64.',
  [ErrorCodes.GENERATE_UUID_ERROR]: 'Failed to generate UUID.',

  // Validation Errors
  [ErrorCodes.INVALID_INPUT_ERROR]: 'Invalid input provided.',
  [ErrorCodes.VALIDATION_ERROR]: 'Data validation failed.',

  // Mnemonic Errors
  [ErrorCodes.MNEMONIC_GENERATE_ERROR]: 'Failed to generate mnemonic.',
  [ErrorCodes.MNEMONIC_DERIVE_ERROR]: 'Failed to derive key from mnemonic.',
  [ErrorCodes.MNEMONIC_VALIDATE_ERROR]: 'Invalid mnemonic.',
  [ErrorCodes.MNEMONIC_TO_SEED_ERROR]: 'Failed to convert mnemonic to seed.',

  // Contact and Chat Errors
  [ErrorCodes.CONTACT_NOT_FOUND]: 'The specified contact was not found.',
  [ErrorCodes.CHAT_NOT_FOUND]: 'The specified chat was not found.',
  [ErrorCodes.DELETE_CHAT_ERROR]: 'Failed to delete the chat.',
  [ErrorCodes.DELETE_CONTACT_ERROR]: 'Failed to delete the contact.',
  [ErrorCodes.START_CHAT_ERROR]: 'Failed to start a new chat.',

  // REST API Errors
  [ErrorCodes.POST_DATA_ERROR]: 'Failed to post data to the REST API.',
  [ErrorCodes.GET_DATA_ERROR]: 'Failed to get data from the REST API.',

  // Server Handshake Errors
  [ErrorCodes.SERVER_HANDSHAKE_ERROR]:
    'Failed to initiate a handshake with the server.',

  // Async Storage Errors
  [ErrorCodes.ASYNC_STORAGE_SET_ERROR]: 'Failed to set data to Async Storage.',
  [ErrorCodes.ASYNC_STORAGE_GET_ERROR]:
    'Failed to get data from Async Storage.',
  [ErrorCodes.ASYNC_STORAGE_DELETE_ERROR]:
    'Failed to delete data from Async Storage.',
  [ErrorCodes.ASYNC_STORAGE_SECURE_SET_ERROR]:
    'Failed to securely set data to Async Storage.',
  [ErrorCodes.ASYNC_STORAGE_SECURE_GET_ERROR]:
    'Failed to securely get data from Async Storage.',
};
