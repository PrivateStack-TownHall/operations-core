import { AppService } from './app.service';

describe('AppService', () => {
  let service: AppService;

  beforeEach(() => {
    service = new AppService();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns the application banner message', () => {
    expect(service.getHello()).toBe('Pineapple Stack API');
  });
});
