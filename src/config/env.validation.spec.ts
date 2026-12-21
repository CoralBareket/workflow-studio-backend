import { envValidationSchema } from './env.validation';

describe('Environment validation', () => {
  it('should use default values when no variables are provided', () => {
    const { error, value } = envValidationSchema.validate({});

    expect(error).toBeUndefined();

    expect(value).toEqual({
      NODE_ENV: 'development',
      PORT: 3000,
    });
  });

  it('should convert the port from a string to a number', () => {
    const { error, value } = envValidationSchema.validate({
      PORT: '4000',
    });

    expect(error).toBeUndefined();

    expect(value).toMatchObject({
      PORT: 4000,
    });
  });

  it.each(['invalid', '0', '-1', '65536', '3.5'])(
    'should reject invalid port: %s',
    (port) => {
      const { error } = envValidationSchema.validate({
        PORT: port,
      });

      expect(error).toBeDefined();
    },
  );

  it('should reject an invalid environment', () => {
    const { error } = envValidationSchema.validate({
      NODE_ENV: 'invalid',
    });

    expect(error).toBeDefined();
  });

  it('should allow unknown environment variables', () => {
    const { error } = envValidationSchema.validate({
      UNKNOWN_VARIABLE: 'some-value',
    });

    expect(error).toBeUndefined();
  });

  it('should report multiple validation errors', () => {
    const { error } = envValidationSchema.validate({
      NODE_ENV: 'invalid',
      PORT: 'invalid',
    });

    expect(error?.details).toHaveLength(2);
  });
});
