import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'employeePipe',
})

export class EmployeePipe implements PipeTransform {
  transform(value: any[], type: 'total' | 'active' ): any {
    if (!value) {
      return 0;
    }

    if (type === 'active') {
      return value.filter((emp) => emp.status === 'Active').length;
    }

    return value.length;
  }
}