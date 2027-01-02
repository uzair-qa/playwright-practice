type Contact = {
    firstName: string;
    lastName: string;
    email: string;
    message: string;
};

export function createContact(overrides : Partial<Contact>= {}) {
    return{
        firstName: 'test',
        lastName: 'user',
        email: `test${Date.now()}@example.com`,
        message: 'A'.repeat(50),
        ...overrides
    };
}
