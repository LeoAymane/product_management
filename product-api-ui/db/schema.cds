
namespace shop;

entity Products {
  key ID            : UUID;
      name          : String;
      category      : String enum { drinks; grocery; };
      creation_date : Timestamp;
      updated_date  : Timestamp;
}
